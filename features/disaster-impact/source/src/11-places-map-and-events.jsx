const oj = {
    "Port-au-Prince": [
        18.594,
        -72.307
    ],
    Carrefour: [
        18.534,
        -72.409
    ],
    Delmas: [
        18.545,
        -72.302
    ],
    "Petion-Ville": [
        18.513,
        -72.285
    ],
    Leogane: [
        18.511,
        -72.634
    ],
    "Les Cayes": [
        18.193,
        -73.75
    ],
    Aquin: [
        18.28,
        -73.398
    ],
    Cavaillon: [
        18.3,
        -73.655
    ],
    Gonaives: [
        19.448,
        -72.689
    ],
    "Saint-Marc": [
        19.108,
        -72.693
    ],
    Dessalines: [
        19.262,
        -72.512
    ],
    "Cap-Haitien": [
        19.758,
        -72.204
    ],
    Limbe: [
        19.705,
        -72.4
    ],
    Milot: [
        19.61,
        -72.213
    ],
    Jacmel: [
        18.234,
        -72.535
    ],
    Marigot: [
        18.231,
        -72.322
    ]
};
const sj = {
    Ouest: [
        `Port-au-Prince`,
        `Carrefour`,
        `Delmas`,
        `Petion-Ville`,
        `Leogane`
    ],
    Sud: [
        `Les Cayes`,
        `Aquin`,
        `Cavaillon`
    ],
    Artibonite: [
        `Gonaives`,
        `Saint-Marc`,
        `Dessalines`
    ],
    Nord: [
        `Cap-Haitien`,
        `Limbe`,
        `Milot`
    ],
    "Sud-Est": [
        `Jacmel`,
        `Marigot`
    ]
};
const cj = [
    [
        18,
        -74.5
    ],
    [
        20.1,
        -71.6
    ]
];
const lj = (e)=>e.flatMap((e)=>{
        let t = e.split(` > `);
        let n = t[t.length - 1];
        if (oj[n]) {
            return [
                oj[n]
            ];
        }
        return (sj[n] || []).map((e)=>oj[e]);
    });
const uj = {
    polygon: `Draw area`,
    point: `Add point`,
    line: `Line`,
    rectangle: `Rectangle`,
    circle: `Circle`
};
const dj = {
    polygon: `Click on the map to add corners. Click the first corner to finish.`,
    line: `Click on the map to add points. Press Finish when done.`,
    point: `Click on the map to add a point.`,
    rectangle: `Click one corner, then the opposite corner.`,
    circle: `Click the centre, then click to set the size.`
};
const fj = {
    color: `#2A7A6A`,
    weight: 2,
    fillOpacity: 0.2
};
const pj = (e)=>{
    let t = (t)=>e.filter((e)=>e.type === t).length;
    let n = t(`polygon`) + t(`rectangle`) + t(`circle`) + t(`geojson`);
    let r = t(`point`);
    let i = t(`line`);
    return [
        n && `${n} ${n === 1 ? `area` : `areas`}`,
        i && `${i} ${i === 1 ? `line` : `lines`}`,
        r && `${r} ${r === 1 ? `point` : `points`}`
    ].filter(Boolean).join(`, `);
};
function Mj1Component({ isOpen, onClose, onAdd, areas = [], initial = null }) {
    let aRef = _.useRef(null);
    let oRef = _.useRef(null);
    let sRef = _.useRef(null);
    let cRef = _.useRef(null);
    let lRef = _.useRef(null);
    let [u, setU] = _.useState(null);
    let fRef = _.useRef(null);
    fRef.current = u;
    let [p, setP] = _.useState(null);
    let hRef = _.useRef(null);
    hRef.current = p;
    let [g, setG] = _.useState([]);
    let yRef = _.useRef([]);
    yRef.current = g;
    let [b, setB] = _.useState([]);
    let [S, setS] = _.useState(``);
    let [w, setW] = _.useState(``);
    let [E, setE] = _.useState(``);
    let [O, setO] = _.useState(``);
    let [A, setA] = _.useState(false);
    _.useEffect(()=>{
        if (isOpen) {
            setP(null);
            setG([]);
            setB(initial && initial.shapes || []);
            setS(initial ? initial.title : ``);
            setW(``);
            setE(``);
            setO(``);
            setA(false);
            setU(null);
        }
    }, [
        isOpen
    ]);
    let M = (e, t)=>{
        setB((n)=>[
                ...n,
                {
                    type: e,
                    ...t
                }
            ]);
        setG([]);
        setP(null);
    };
    let N = ()=>{
        let yRef_current = yRef.current;
        let hRef_current = hRef.current;
        if (hRef_current === `polygon` && yRef_current.length >= 3) {
            M(`polygon`, {
                latlngs: yRef_current
            });
        } else if (hRef_current === `line` && yRef_current.length >= 2) {
            M(`line`, {
                latlngs: yRef_current
            });
        }
    };
    _.useEffect(()=>{
        if (!isOpen) {
            return;
        }
        let t;
        let n = setTimeout(()=>{
            if (!aRef.current) {
                return;
            }
            t = aj.default.map(aRef.current, {
                zoomControl: false,
                attributionControl: true
            });
            aj.default.control.zoom({
                position: `bottomright`
            }).addTo(t);
            aj.default.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
                maxZoom: 16,
                attribution: `Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors`
            }).addTo(t);
            let e = lj(areas);
            sRef.current = aj.default.featureGroup().addTo(t);
            cRef.current = aj.default.layerGroup().addTo(t);
            lRef.current = aj.default.layerGroup().addTo(t);
            if (initial && initial.shapes && initial.shapes.length) {
                I(initial.shapes, null);
                try {
                    t.fitBounds(sRef.current.getBounds().pad(0.3), {
                        maxZoom: 15
                    });
                } catch  {
                    t.fitBounds(cj);
                }
            } else {
                if (e.length) {
                    t.fitBounds(aj.default.latLngBounds(e).pad(0.4), {
                        maxZoom: 11
                    });
                } else {
                    t.fitBounds(cj);
                }
            }
            t.on(`click`, (e)=>{
                let hRef_current = hRef.current;
                if (!hRef_current) {
                    setU(null);
                    return;
                }
                let r = [
                    e.latlng.lat,
                    e.latlng.lng
                ];
                let yRef_current = yRef.current;
                if (hRef_current === `point`) {
                    M(`point`, {
                        latlng: r
                    });
                } else if (hRef_current === `polygon` && yRef_current.length >= 3 && t.latLngToContainerPoint(yRef_current[0]).distanceTo(e.containerPoint) < 12) {
                    M(`polygon`, {
                        latlngs: yRef_current
                    });
                } else if (hRef_current === `rectangle` && yRef_current.length === 1) {
                    M(`rectangle`, {
                        bounds: [
                            yRef_current[0],
                            r
                        ]
                    });
                } else if (hRef_current === `circle` && yRef_current.length === 1) {
                    M(`circle`, {
                        latlng: yRef_current[0],
                        radius: t.distance(yRef_current[0], r)
                    });
                } else {
                    setG([
                        ...yRef_current,
                        r
                    ]);
                }
            });
            oRef.current = t;
        }, 60);
        return ()=>{
            clearTimeout(n);
            if (t) {
                t.remove();
            }
            oRef.current = null;
        };
    }, [
        isOpen
    ]);
    let P = {
        color: `#1A1714`,
        weight: 3,
        dashArray: `6 4`,
        fillOpacity: 0.25
    };
    let icon = aj.default.divIcon({
        className: `fp-handle`,
        iconSize: [
            14,
            14
        ]
    });
    function I(e, t) {
        if (sRef.current) {
            sRef.current.clearLayers();
            lRef.current.clearLayers();
            e.forEach((e, n)=>{
                let r = n === t ? P : fj;
                let i;
                if (e.type === `polygon`) {
                    i = aj.default.polygon(e.latlngs, r);
                }
                if (e.type === `line`) {
                    i = aj.default.polyline(e.latlngs, r);
                }
                if (e.type === `rectangle`) {
                    i = aj.default.rectangle(e.bounds, r);
                }
                if (e.type === `circle`) {
                    i = aj.default.circle(e.latlng, {
                        ...r,
                        radius: e.radius
                    });
                }
                if (e.type === `point`) {
                    i = aj.default.circleMarker(e.latlng, {
                        ...r,
                        radius: 7,
                        fillOpacity: 0.9
                    });
                }
                if (e.type === `geojson`) {
                    i = aj.default.geoJSON(e.data, {
                        style: r,
                        pointToLayer: (e, t)=>aj.default.circleMarker(t, {
                                ...r,
                                radius: 7,
                                fillOpacity: 0.9
                            })
                    });
                }
                if (!i || (i.on(`click`, (e)=>{
                    if (!hRef.current) {
                        aj.default.DomEvent.stopPropagation(e);
                        setU(n);
                    }
                }), i.addTo(sRef.current), n !== t)) {
                    return;
                }
                let a = (e)=>setB((t)=>t.map((t, r)=>{
                            if (r === n) {
                                return {
                                    ...t,
                                    ...e
                                };
                            }
                            return t;
                        }));
                let o = (e, t, n)=>{
                    let r = aj.default.marker(e, {
                        icon,
                        draggable: true,
                        keyboard: false
                    }).addTo(lRef.current);
                    r.on(`drag`, (e)=>t(e.target.getLatLng()));
                    r.on(`dragend`, (e)=>n(e.target.getLatLng()));
                };
                let c = (e)=>[
                        e.lat,
                        e.lng
                    ];
                if (e.type === `polygon` || e.type === `line`) {
                    let t = e.latlngs.map((e)=>[
                            ...e
                        ]);
                    t.forEach((e, n)=>o(e, (e)=>{
                            t[n] = c(e);
                            i.setLatLngs(t);
                        }, ()=>a({
                                latlngs: t.map((e)=>[
                                        ...e
                                    ])
                            })));
                }
                if (e.type === `rectangle`) {
                    let t = e.bounds.map((e)=>[
                            ...e
                        ]);
                    t.forEach((e, n)=>o(e, (e)=>{
                            t[n] = c(e);
                            i.setBounds(t);
                        }, ()=>a({
                                bounds: t.map((e)=>[
                                        ...e
                                    ])
                            })));
                }
                if (e.type === `circle`) {
                    o(e.latlng, (e)=>i.setLatLng(e), (e)=>a({
                            latlng: c(e)
                        }));
                }
                if (e.type === `point`) {
                    o(e.latlng, (e)=>i.setLatLng(e), (e)=>a({
                            latlng: c(e)
                        }));
                }
            });
        }
    }
    _.useEffect(()=>{
        I(b, u);
    }, [
        b,
        u
    ]);
    _.useEffect(()=>{
        if (cRef.current) {
            cRef.current.clearLayers();
            if (g.length > 1) {
                aj.default.polyline(g, {
                    ...fj,
                    dashArray: `4 4`
                }).addTo(cRef.current);
            }
            g.forEach((e, t)=>aj.default.circleMarker(e, {
                    color: `#2A7A6A`,
                    weight: 2,
                    radius: t === 0 ? 7 : 4,
                    fillColor: `#fff`,
                    fillOpacity: 1
                }).addTo(cRef.current));
        }
    }, [
        g
    ]);
    let R = ()=>{
        setU(null);
        if (g.length) {
            setG((e)=>e.slice(0, -1));
        } else {
            setB((e)=>e.slice(0, -1));
        }
    };
    let z = ()=>{
        setU(null);
        setG([]);
        setB([]);
    };
    let B = (e)=>{
        setU(null);
        setG([]);
        setP(e);
    };
    let V = ()=>{
        setB((e)=>e.filter((e, t)=>t !== u));
        setU(null);
    };
    let H = (e)=>{
        setO(``);
        if (oRef.current) {
            oRef.current.flyTo(oj[e], 12, {
                duration: 0.6
            });
        }
    };
    let onSelect = async (e)=>{
        let t = e && e[0];
        if (t) {
            try {
                let e = JSON.parse(await t.text());
                let n = aj.default.geoJSON(e);
                if (!n.getLayers().length) {
                    throw Error(`empty`);
                }
                setB((t)=>[
                        ...t,
                        {
                            type: `geojson`,
                            data: e
                        }
                    ]);
                setE(``);
                if (!S.trim()) {
                    setS(t.name.replace(/\.[^.]+$/, ``));
                }
                oRef.current?.fitBounds(n.getBounds().pad(0.2));
            } catch  {
                setE(`${t.name} could not be read. Upload a GeoJSON file.`);
            }
        }
    };
    let te = initial ? JSON.stringify(b) !== JSON.stringify(initial.shapes || []) || S.trim() !== initial.title : b.length > 0 || g.length > 0 || S.trim();
    let ne = ()=>{
        if (te) {
            setA(true);
        } else {
            onClose();
        }
    };
    let U = ()=>{
        if (S.trim()) {
            onAdd({
                id: initial ? initial.id : Date.now(),
                title: S.trim(),
                summary: pj(b),
                shapes: b
            });
            onClose();
        } else {
            setW(`Enter a title.`);
            document.getElementById(`fp-title`)?.focus();
        }
    };
    let re = O.trim() ? Object.keys(oj).filter((e)=>e.toLowerCase().includes(O.toLowerCase())).slice(0, 6) : [];
    let ie = u != null && b[u] ? b[u].type : null;
    let ae = p ? dj[p] : ie ? ie === `geojson` ? `Shape from a file selected. You can delete it.` : ie === `point` || ie === `circle` ? `Drag the handle to move it, or delete it.` : `Drag the corners to move them, or delete the shape.` : b.length ? `Click a shape to change or delete it. Or add a title and save.` : `Choose Draw area or Add point, then click on the map.`;
    let W = p && ![
        `polygon`,
        `point`
    ].includes(p) ? uj[p] : `More shapes`;
    return <OS className={`scrim fp-scrim`} isOpen={isOpen} isKeyboardDismissDisabled={false} onOpenChange={(e)=>{
        if (!e) {
            ne();
        }
    }}><ES className={`fp-modal`}><P_ className={`fp-dialog`} aria-labelledby={`fp-heading`}><div className={`fp-top`}><Ao1 id={`fp-heading`} slot={`title`} className={`t-section`}>{initial ? `Edit spatial footprint` : `Add spatial footprint`}</Ao1><div className={`fp-search`}><JC1 aria-label={`Search for a place`} value={O} onChange={setO} className={`w-full`}><Od className={`input w-full`} placeholder={`Search for a place, for example Les Cayes`}/></JC1>{re.length > 0 && <Om aria-label={`Places`} className={`fp-hits`} onAction={(e)=>H(e)} items={re.map((e)=>({
            id: e
        }))}>{(e)=><Mm id={e.id} className={`menu-item px-3 py-2`}>{e.id}</Mm>}</Om>}{O.trim() && re.length === 0 && <div className={`fp-hits px-3 py-2 text-fg-2`}>{`No place matches.`}</div>}</div><Y className={`icon-btn`} aria-label={`Close`} onPress={ne}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`fp-map-wrap`}><div ref={aRef} className={`fp-map`} role={`application`} aria-label={`Map. Drawing needs a mouse or touch screen. To record the location with a keyboard, use Geographic levels.`}/><div className={`fp-tools`} role={`toolbar`} aria-label={`Drawing tools`}><Y className={`fp-tool ${p === `polygon` ? `is-on` : ``}`} aria-pressed={p === `polygon`} onPress={()=>B(`polygon`)}><IA1 className={`i`} aria-hidden={`true`}/>{`Draw area`}</Y><Y className={`fp-tool ${p === `point` ? `is-on` : ``}`} aria-pressed={p === `point`} onPress={()=>B(`point`)}><Xk className={`i`} aria-hidden={`true`}/>{`Add point`}</Y><SComponent><Y className={`fp-tool ${[
        `line`,
        `rectangle`,
        `circle`
    ].includes(p) ? `is-on` : ``}`}>{W}<Ok className={`i`} aria-hidden={`true`}/></Y><Dg className={`menu-popover`} placement={`bottom start`}><W6 className={`menu-list`} onAction={(e)=>B(e)}>{[
        `line`,
        `rectangle`,
        `circle`
    ].map((e)=><K3 key={e} id={e} className={`menu-item px-3 py-2`}>{uj[e]}</K3>)}</W6></Dg></SComponent><span className={`fp-sep`} aria-hidden={`true`}/><Y className={`fp-tool`} onPress={R} isDisabled={!g.length && !b.length}><MA1 className={`i`} aria-hidden={`true`}/>{`Undo`}</Y><Y className={`fp-tool`} onPress={z} isDisabled={!g.length && !b.length}><UA1 className={`i`} aria-hidden={`true`}/>{`Clear`}</Y><Yx1 acceptedFileTypes={[
        `.geojson`,
        `.json`,
        `application/geo+json`,
        `application/json`
    ]} onSelect={onSelect}><Y className={`fp-tool`}><GA1 className={`i`} aria-hidden={`true`}/>{`Upload file`}</Y></Yx1>{u != null && <Y className={`fp-tool fp-danger`} onPress={V}><UA1 className={`i`} aria-hidden={`true`}/>{`Delete shape`}</Y>}{p === `line` && g.length >= 2 || p === `polygon` && g.length >= 3 ? <Y className={`fp-tool is-on`} onPress={N}>{`Finish`}</Y> : null}</div></div><div className={`fp-bottom`}><p className={`text-fg-2 fp-hint`} role={`status`}>{E ? <span className={`field-error`}>{E}</span> : ae}{b.length > 0 && !p && <span className={`text-fg`}>{` `}{pj(b)}{` drawn.`}</span>}</p><div className={`fp-actions`}>{b.length > 0 && <PE id={`fp-title`} className={`field fp-title`} value={S} onChange={(e)=>{
        setS(e);
        setW(``);
    }} isInvalid={!!w}><Oa className={`sr-only`}>{`Title (required)`}</Oa><Od className={`input w-full`} placeholder={`Title, for example Flooded area, Les Cayes`} aria-describedby={w ? `fp-err` : undefined}/>{w && <p id={`fp-err`} className={`field-error`} role={`alert`}>{w}</p>}</PE>}<QComponent variant={`secondary`} onPress={ne}>{`Cancel`}</QComponent>{b.length > 0 && <QComponent variant={`primary`} onPress={U}>{initial ? `Save changes` : `Add footprint`}</QComponent>}</div></div>{A && <div className={`fp-confirm-scrim`}><div className={`modal`} role={`alertdialog`} aria-modal={`true`} aria-labelledby={`fp-c-h`}><div className={`modal-head`}><h2 id={`fp-c-h`} className={`t-section`}>{initial ? `Discard your changes?` : `Discard this footprint?`}</h2></div><div className={`modal-body`}>{initial ? `The footprint stays as it was.` : `What you drew is lost.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} autoFocus onPress={()=>setA(false)}>{`Keep drawing`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
        setA(false);
        onClose();
    }}>{initial ? `Discard changes` : `Discard`}</QComponent></div></div></div>}</P_></ES></OS>;
}
const hj = [
    `Basic information`,
    `Linked records and events`,
    `Additional details`,
    `Review and save`
];
const Cte = [
    `Required`,
    `Optional`,
    `Optional`,
    `Required`
];
const gj = {
    Hydrometeorological: {
        Flood: [
            `Riverine flood`,
            `Flash flood`,
            `Coastal flood`
        ],
        Storm: [
            `Tropical cyclone`,
            `Convective storm`
        ],
        Drought: [
            `Meteorological drought`
        ]
    },
    Geological: {
        Earthquake: [
            `Ground shaking`,
            `Tsunami`
        ],
        "Mass movement": [
            `Landslide`,
            `Rockfall`
        ]
    },
    Biological: {
        Epidemic: [
            `Cholera`,
            `Dengue`
        ]
    }
};
const _j = [];
Object.entries(gj).forEach(([e, t])=>Object.entries(t).forEach(([t, n])=>n.forEach((hazard)=>_j.push({
                type: e,
                cluster: t,
                hazard
            }))));
const vj = {
    Ouest: [
        `Port-au-Prince`,
        `Carrefour`,
        `Delmas`,
        `Petion-Ville`,
        `Leogane`
    ],
    Sud: [
        `Les Cayes`,
        `Aquin`,
        `Cavaillon`
    ],
    Artibonite: [
        `Gonaives`,
        `Saint-Marc`,
        `Dessalines`
    ],
    Nord: [
        `Cap-Haitien`,
        `Limbe`,
        `Milot`
    ],
    "Sud-Est": [
        `Jacmel`,
        `Marigot`
    ]
};
const yj = [
    `January`,
    `February`,
    `March`,
    `April`,
    `May`,
    `June`,
    `July`,
    `August`,
    `September`,
    `October`,
    `November`,
    `December`
];
const bj = [
    {
        id: `he1`,
        uuid: `7d043195-ac0c-4de8-91ef-251764684789`,
        kind: `Hazardous event`,
        name: `Ground shaking`,
        path: `Geological > Earthquake`,
        date: `2021-08-14`
    },
    {
        id: `he2`,
        uuid: `b81f90c2-3e5a-4d17-a6b4-0c9e57d21a43`,
        kind: `Hazardous event`,
        name: `Riverine flood`,
        path: `Hydrometeorological > Flood`,
        date: `2020-08-22`
    },
    {
        id: `he3`,
        uuid: `2ce6a7f0-91d8-4b3c-8f52-6d03a1b9e871`,
        kind: `Hazardous event`,
        name: `Tropical cyclone`,
        path: `Hydrometeorological > Storm`,
        date: `2016-10-01`
    },
    {
        id: `he4`,
        uuid: `e49d12ab-7c60-4f8e-9b35-a2f8c04d6e17`,
        kind: `Hazardous event`,
        name: `Tsunami`,
        path: `Geological > Earthquake`,
        date: `2021-08-14`
    },
    {
        id: `he5`,
        uuid: `51a8c3d9-0f7b-4e26-b1d4-83e9a70c25f6`,
        kind: `Hazardous event`,
        name: `Landslide`,
        path: `Geological > Mass movement`,
        date: `2025-03-07`
    },
    {
        id: `he6`,
        uuid: `a07b64e1-d2c9-4358-9e0a-b6f1432d8c59`,
        kind: `Hazardous event`,
        name: `Drought`,
        path: `Hydrometeorological`,
        date: `2019-02-18`
    }
];
const wte = (e)=>e.kind === `Hazardous event` || e.kind === `Disaster event`;
const xj = (e)=>[
        e.uuid && `ID ${e.uuid.slice(0, 5)}`,
        !wte(e) && e.kind,
        e.path,
        wj(e.date)
    ].filter(Boolean).join(` - `);
const Sj = [
    {
        id: `de1`,
        uuid: `3f9a2c71-5b0e-4d68-a1c4-9e7d03b5f812`,
        kind: `Disaster event`,
        name: `Hurricane Matthew`,
        path: `Hydrometeorological > Storm`,
        date: `2016-10-04`
    },
    {
        id: `de2`,
        uuid: `c52e8d04-17fa-4a39-b6d1-40a9e3c7b265`,
        kind: `Disaster event`,
        name: `Earthquake in the south-west`,
        path: `Geological > Earthquake`,
        date: `2021-08-14`
    },
    {
        id: `de3`,
        uuid: `8b14f6e9-2d73-4c0a-95e8-d1a6c4072f3b`,
        kind: `Disaster event`,
        name: `Flash floods in Les Cayes`,
        path: `Hydrometeorological > Flood`,
        date: `2023-06-03`
    },
    {
        id: `de4`,
        uuid: `0e7c3a95-f4b2-48d1-8a60-7c92e15d4b39`,
        kind: `Disaster event`,
        name: `Coastal flooding in Jacmel`,
        path: `Hydrometeorological > Flood`,
        date: `2025-07-30`
    },
    {
        id: `de5`,
        uuid: `d96a01b3-6e48-4f27-b3c5-18f7a2e09d64`,
        kind: `Disaster event`,
        name: `Aftershocks in Nippes`,
        path: `Geological > Earthquake`,
        date: `2021-08-16`
    },
    {
        id: `de6`,
        uuid: `74b5e2c8-a03d-49f6-8e1b-c5d9702a6f13`,
        kind: `Disaster event`,
        name: `Rockfall on the Route Nationale 2`,
        path: `Geological > Mass movement`,
        date: `2025-03-08`
    }
];
const Cj = [
    {
        id: `r1`,
        kind: `Damages`,
        name: `Housing damaged, Les Cayes`,
        date: `2023-06-04`
    },
    {
        id: `r2`,
        kind: `Damages`,
        name: `Road network damaged, Sud`,
        date: `2023-06-05`
    },
    {
        id: `r3`,
        kind: `Losses`,
        name: `Crop losses, Cavaillon`,
        date: `2023-06-10`
    },
    {
        id: `r4`,
        kind: `Human effects`,
        name: `Displaced people, Les Cayes`,
        date: `2023-06-04`
    },
    {
        id: `r5`,
        kind: `Human effects`,
        name: `Injured people, Aquin`,
        date: `2023-06-04`
    },
    {
        id: `r6`,
        kind: `Non-economic losses`,
        name: `Loss of cultural sites, Jacmel`,
        date: `2023-06-12`
    },
    {
        id: `r7`,
        kind: `Disruptions`,
        name: `Water supply interrupted, Les Cayes`,
        date: `2023-06-04`
    },
    {
        id: `r8`,
        kind: `Disruptions`,
        name: `Schools closed, Sud`,
        date: `2023-06-06`
    }
];
var wj = (e)=>new Date(e).toLocaleDateString(`en-GB`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    });
function TjComponent({ label, items, value, onChange, placeholder, help, disabled, width, error, descs, hideLabel }) {
    return <VC className={`field`} selectedKey={value || null} onSelectionChange={onChange} isDisabled={disabled} isInvalid={!!error}><Oa className={hideLabel ? `sr-only` : `field-label`}>{label}</Oa><Y className={`select-trigger`} style={width ? {
        width: `min(${width}px, 100%)`
    } : undefined}><GC className={`sel-value`}>{({ selectedText })=>selectedText || <span className={`text-fg-2`}>{placeholder}</span>}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y>{help && <So1 slot={`description`} className={`field-help`}>{help}</So1>}{error && <Gu className={`field-error`}>{error}</Gu>}<Dg className={`pop`} offset={4}><div className={`pop-card`} style={descs ? {
        width: `var(--trigger-width)`
    } : {
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`} aria-label={label}>{items.map((e)=><Mm key={e} id={e} textValue={e} className={`menu-item${descs ? ` has-desc` : ``}`}>{({ isSelected })=><><span className={`option-label flex flex-col gap-0.5`} style={descs ? {
                whiteSpace: `normal`
            } : undefined}>{e}{descs && descs[e] && <span className={`text-fg-2 text-xs`}>{descs[e]}</span>}</span>{isSelected && <Ek className={`i shrink-0`} aria-hidden={`true`}/>}</>}</Mm>)}</Om></div></Dg></VC>;
}
function EjComponent({ label, value, onChange, placeholder, help, error, required, inputMode, maxLength, width }) {
    return <PE className={`field`} value={value} onChange={onChange} isInvalid={!!error} isRequired={required} style={width ? {
        width
    } : undefined}><Oa className={`field-label`}>{label}{required && <>{` `}<span className={`text-fg-2`}>{`(required)`}</span></>}</Oa><Od className={`input w-full`} placeholder={placeholder} inputMode={inputMode} maxLength={maxLength}/>{help && <So1 slot={`description`} className={`field-help`}>{help}</So1>}<Gu className={`field-error`}>{error}</Gu></PE>;
}
const Dj = {
    day: `Full date`,
    month: `Month and year`,
    year: `Year only`
};
function OjComponent({ label, value, onChange, error, simple, noTime }) {
    let o = (e)=>onChange({
            ...value,
            ...e
        });
    let s = <EjComponent label={`Year`} value={value.year} onChange={(e)=>o({
            year: e.replace(/\D/g, ``).slice(0, 4)
        })} placeholder={`2026`} width={100} inputMode={`numeric`}/>;
    return <fieldset className={`flex flex-col gap-2 min-w-0`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }}><legend className={simple ? `sr-only` : `field-label mb-2`}>{label}</legend><div className={`flex flex-wrap items-start gap-3`}>{!simple && <div style={{
        width: 160
    }}><TjComponent label={`Level of detail`} items={Object.values(Dj)} value={Dj[value.prec]} onChange={(e)=>o({
            prec: Object.keys(Dj).find((t)=>Dj[t] === e)
        })}/></div>}{value.prec === `day` && <><Yy className={`field`} granularity={`day`} value={value.day ? xc(value.day) : null} onChange={(e)=>o({
            day: e ? e.toString() : ``
        })} isInvalid={!!error}><Oa className={`field-label`}>{simple ? label : `Date`}</Oa><Ed className={`input date-group`} style={{
        width: 180
    }}><Zy1 className={`date-input`}>{(e)=><Hy segment={e} className={`date-seg`}/>}</Zy1><Y className={`icon-btn date-btn`} aria-label={`Open calendar for ${label.toLowerCase()}`}><Wk1 className={`i`} aria-hidden={`true`}/></Y></Ed><Dg className={`pop-card`} offset={4}><P_ className={`outline-none`}><Tee1 className={`cal`}><header className={`cal-head`}><Y slot={`previous`} className={`icon-btn`} aria-label={`Previous month`}><Ak className={`i`} aria-hidden={`true`}/></Y><Ao1 className={`cal-title`}/><Y slot={`next`} className={`icon-btn`} aria-label={`Next month`}><Mk className={`i`} aria-hidden={`true`}/></Y></header><Nee1 className={`cal-grid`}><Ru>{(e)=><Bu className={`cal-dow`}>{e}</Bu>}</Ru><Hu>{(e)=><Uu date={e} className={`cal-cell`}/>}</Hu></Nee1></Tee1></P_></Dg></Yy>{!simple && !noTime && <Ry className={`field`} granularity={`minute`} hourCycle={24} value={value.time ? bc(value.time) : null} onChange={(e)=>o({
            time: e ? e.toString().slice(0, 5) : ``
        })}><Oa className={`field-label`}>{`Time (optional)`}</Oa><Ed className={`input date-group`} style={{
        width: 110
    }}><Zy1 className={`date-input`}>{(e)=><Hy segment={e} className={`date-seg`}/>}</Zy1></Ed><So1 slot={`description`} className={`field-help`}>{`24-hour, for example 14:30`}</So1></Ry>}</>}{value.prec === `month` && <><div style={{
        width: 150
    }}><TjComponent label={`Month`} items={yj} value={value.month} onChange={(month)=>o({
            month
        })} placeholder={`Select`}/></div>{s}</>}{value.prec === `year` && s}</div>{error && <p className={`field-error`} role={`alert`}>{error}</p>}</fieldset>;
}
function Kj1Component({ title, help, children }) {
    return <section className={`flex flex-col gap-4`} aria-label={title}><div><h2 className={`t-section`}>{title}</h2>{help && <p className={`mt-1 text-fg-2`}>{help}</p>}</div>{children}</section>;
}
function AjComponent({ isOpen, value, onClose, onApply, help = `Choose the areas where the event was experienced.` }) {
    let [a, setA] = _.useState(value);
    let [s, setS] = _.useState(``);
    _.useEffect(()=>{
        if (isOpen) {
            setA(value);
            setS(``);
        }
    }, [
        isOpen
    ]);
    let l = (e, t)=>`${e} > ${t}`;
    let u = (e)=>setA((t)=>{
            if (t.includes(e)) {
                return t.filter((t)=>t !== e);
            }
            return [
                ...t,
                e
            ];
        });
    let d = Object.entries(vj).map(([e, t])=>[
            e,
            t.filter((t)=>`${e} ${t}`.toLowerCase().includes(s.toLowerCase()))
        ]).filter(([, e])=>e.length);
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><div><Ao1 slot={`title`} className={`t-section`}>{`Select geographic levels`}</Ao1><p className={`mt-1 text-fg-2`}>{help}</p></div><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-4`}><JC1 aria-label={`Search locations`} value={s} onChange={setS}><Od className={`input w-full`} placeholder={`Search locations`}/></JC1><div className={`flex flex-col gap-3 overflow-auto`} style={{
            maxHeight: `min(360px, 45vh)`
        }}>{d.length === 0 && <span className={`text-fg-2`}>{`No location matches.`}</span>}{d.map(([e, t])=>{
            let length = vj[e].filter((t)=>a.includes(l(e, t))).length;
            let r = length === vj[e].length;
            return <div key={e} className={`flex flex-col gap-2`}><Cd className={`check`} isSelected={r} isIndeterminate={length > 0 && !r} onChange={(t)=>setA((n)=>[
                        ...n.filter((t)=>!t.startsWith(`${e} > `)),
                        ...t ? vj[e].map((t)=>l(e, t)) : []
                    ])}>{({ isIndeterminate })=><><span className={`box`}>{isIndeterminate ? <EA1 className={`i`} aria-hidden={`true`}/> : <Ek className={`i`} aria-hidden={`true`}/>}</span><span className={`font-medium text-fg`}>{e}</span></>}</Cd><div className={`flex flex-col gap-2 pl-6`}>{t.map((t)=><Cd key={t} className={`check`} isSelected={a.includes(l(e, t))} onChange={()=>u(l(e, t))}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{t}</Cd>)}</div></div>;
        })}</div><div className={`flex items-center justify-between`}><span className={`text-fg-2`} aria-live={`polite`}>{a.length}{` `}{a.length === 1 ? `location` : `locations`}{` selected`}</span><QComponent variant={`ghost`} onPress={()=>setA([])}>{`Clear all`}</QComponent></div></div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} onPress={()=>{
            onApply(a);
            close();
        }}>{`Done`}</QComponent></div></>}</P_></ES></OS>;
}
function Jj1Component({ isOpen, title, help, sources, value, onClose, onApply, single, noMatch }) {
    let [l, setL] = _.useState(new Set(value));
    let [selectedKey, setSelectedKey] = _.useState(`0`);
    let [p, setP] = _.useState({});
    _.useEffect(()=>{
        if (isOpen) {
            setL(new Set(value));
            setP({});
            setSelectedKey(`0`);
        }
    }, [
        isOpen
    ]);
    let h = sources.length > 1;
    let GComponent = (e, n)=>{
        let r = (p[n] || ``).toLowerCase();
        let i = e.items.filter((e)=>`${e.name} ${e.kind} ${e.path || ``} ${e.uuid || ``}`.toLowerCase().includes(r));
        return <div className={`flex flex-col gap-4`}><JC1 aria-label={`Search ${e.groupLabel || `records`}`.toLowerCase()} value={p[n] || ``} onChange={(e)=>setP((t)=>({
                    ...t,
                    [n]: e
                }))}><Od className={`input w-full`} placeholder={e.items[0]?.kind === `Hazardous event` ? `Search by hazard or ID` : e.items[0]?.kind === `Disaster event` ? `Search by name or ID` : `Search records`}/></JC1><Om aria-label={e.groupLabel || title} selectionMode={single ? `single` : `multiple`} selectedKeys={new Set([
            ...l
        ].filter((t)=>e.items.some((e)=>e.id === t)))} onSelectionChange={(t)=>{
            if (single) {
                setL(new Set(t));
                return;
            }
            let n = e.items.map((e)=>e.id);
            let r = new Set([
                ...l
            ].filter((e)=>!n.includes(e)));
            [
                ...t
            ].forEach((e)=>r.add(e));
            setL(r);
        }} className={`menu-list overflow-auto`} style={{
            maxHeight: `min(380px, 50vh)`
        }} items={i} renderEmptyState={()=><span className={`text-fg-2 p-2 block`}>{noMatch || `Nothing matches.`}</span>}>{(e)=><Mm id={e.id} textValue={e.name} className={`menu-item flex items-center gap-3 px-3 py-3 border-b border-border-subtle`}>{({ isSelected })=><><span className={`check`} data-selected={isSelected ? `` : undefined} aria-hidden={`true`}><span className={`box`}>{isSelected && <Ek className={`i`}/>}</span></span><span className={`flex flex-1 flex-col gap-1 min-w-0 text-left`}><span className={`text-fg`}>{e.name}</span><span className={`text-fg-2 text-label`}>{xj(e)}</span></span></>}</Mm>}</Om></div>;
    };
    let v = (e)=>e.items.filter((e)=>l.has(e.id)).length;
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }}><ES className={`modal`} style={{
        width: `min(600px, 100%)`
    }}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><div><Ao1 slot={`title`} className={`t-section`}>{title}</Ao1>{help && <p className={`mt-1 text-fg-2`}>{help}</p>}</div><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-4`}>{h ? <Fte1 selectedKey={selectedKey} onSelectionChange={(e)=>setSelectedKey(String(e))}><Mte1 aria-label={`Kind of event`} className={`pick-tabs`}>{sources.map((e, t)=><Gte key={t} id={String(t)} className={`pick-tab`}>{e.groupLabel}{v(e) ? ` (${v(e)})` : ``}</Gte>)}</Mte1>{sources.map((e, t)=><_te key={t} id={String(t)} className={`pt-4`}>{GComponent(e, t)}</_te>)}</Fte1> : GComponent(sources[0], 0)}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} onPress={()=>{
            onApply([
                ...l
            ]);
            close();
        }}>{`Done`}</QComponent></div></>}</P_></ES></OS>;
}
function MjComponent({ title, help, empty, sources, selected, onChange, pickerTitle, pickerHelp }) {
    let [c, setC] = _.useState(false);
    let u = sources.map((e)=>({
            label: sources.length > 1 ? e.groupLabel : null,
            rows: selected.map((t)=>e.items.find((e)=>e.id === t)).filter(Boolean).sort((e, t)=>new Date(t.date) - new Date(e.date))
        })).filter((e)=>e.rows.length);
    return <Kj1Component title={title} help={help}>{u.length === 0 ? null : u.map((t)=><div key={t.label || `all`} className={`flex flex-col gap-2`}>{t.label && <h3 className={`field-label`}>{t.label}</h3>}<ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={t.label ? `${title}: ${t.label}` : title}>{t.rows.map((e, t)=><li key={e.id} className={`flex items-center justify-between gap-3 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><span className={`flex flex-col gap-1 min-w-0`}><span className={`truncate text-fg`}>{e.name}</span><span className={`text-fg-2 text-xs`}>{xj(e)}</span></span><Y className={`icon-btn`} aria-label={`Remove ${e.name}`} onPress={()=>onChange(selected.filter((t)=>t !== e.id))}><VA1 className={`i`} aria-hidden={`true`}/></Y></li>)}</ul></div>)}<div><QComponent variant={`secondary`} aria-label={sources.length > 1 ? `Add events to ${title.toLowerCase()}` : undefined} onPress={()=>setC(true)}><OA1 className={`i`} aria-hidden={`true`}/>{sources.length > 1 ? `Add events` : sources[0].addLabel}</QComponent></div><Jj1Component isOpen={c} title={pickerTitle} help={pickerHelp} sources={sources} value={selected} onClose={()=>setC(false)} onApply={onChange}/></Kj1Component>;
}
const Nj = {
    prec: `day`,
    day: ``,
    month: ``,
    year: ``,
    time: ``
};
const Pj = (e)=>{
    if (e.prec === `day`) {
        return e.day;
    }
    if (e.prec === `month`) {
        if (e.year && e.month) {
            return `${e.year}-${String(yj.indexOf(e.month) + 1).padStart(2, `0`)}`;
        }
        return ``;
    }
    return e.year;
};
const Fj = (e)=>!!Pj(e);
const Ij = {
    response: {
        title: `Responses`,
        one: `response operation`,
        help: `Early actions and response operations.`,
        empty: `No responses recorded yet.`,
        add: `Add response`,
        types: [
            `Early action`,
            `Response operation`
        ]
    },
    assessment: {
        title: `Assessments`,
        one: `assessment`,
        help: `Needs assessments and evaluations.`,
        empty: `No assessments recorded yet.`,
        add: `Add assessment`,
        types: [
            `Rapid/Preliminary assessment`,
            `Post-disaster assessment`,
            `Other assessment`
        ]
    },
    declaration: {
        title: `Official declarations`,
        one: `declaration`,
        help: `Official emergency declarations.`,
        empty: `No declarations recorded yet.`,
        add: `Add declaration`
    }
};
const Tte = [
    `Declared / In force`,
    `Extended`,
    `Modified`,
    `Lifted / Revoked`,
    `Expired`,
    `Annulled / Invalidated`
];
const Lj = [
    [
        0,
        -1,
        `Productive`
    ],
    [
        1,
        -1,
        `Social`
    ],
    [
        2,
        -1,
        `Infrastructures`
    ],
    [
        3,
        -1,
        `Cross-cutting`
    ],
    [
        4,
        0,
        `Agriculture`
    ],
    [
        5,
        0,
        `Industry`
    ],
    [
        6,
        0,
        `Tourism`
    ],
    [
        7,
        0,
        `Commerce and Trade`
    ],
    [
        8,
        0,
        `Services`
    ],
    [
        9,
        1,
        `Health`
    ],
    [
        10,
        1,
        `Education`
    ],
    [
        11,
        1,
        `Housing`
    ],
    [
        12,
        1,
        `Culture`
    ],
    [
        13,
        2,
        `Transportation`
    ],
    [
        14,
        2,
        `Energy and Electricity`
    ],
    [
        15,
        2,
        `Information and Communication`
    ],
    [
        16,
        2,
        `Water`
    ],
    [
        17,
        2,
        `Sanitation`
    ],
    [
        18,
        2,
        `Community infrastructure`
    ],
    [
        19,
        3,
        `Environment`
    ],
    [
        20,
        3,
        `Gender`
    ],
    [
        21,
        3,
        `Governance`
    ],
    [
        22,
        3,
        `Employment, Livelihoods and social protection`
    ],
    [
        23,
        3,
        `Disaster Risk Management`
    ],
    [
        24,
        4,
        `Crops`
    ],
    [
        25,
        4,
        `Livestock`
    ],
    [
        26,
        4,
        `Forestry and logging`
    ],
    [
        27,
        4,
        `Aquaculture`
    ],
    [
        28,
        4,
        `Fisheries`
    ],
    [
        29,
        5,
        `Mining and quarrying`
    ],
    [
        30,
        5,
        `Manufacturing`
    ],
    [
        31,
        5,
        `Construction`
    ],
    [
        32,
        6,
        `Accommodation services for visitors`
    ],
    [
        33,
        6,
        `Food and beverage services`
    ],
    [
        34,
        6,
        `Travel agency and reservation services`
    ],
    [
        35,
        6,
        `Recreation and other entertainment`
    ],
    [
        36,
        6,
        `Passenger transport`
    ],
    [
        37,
        7,
        `Wholesale trade`
    ],
    [
        38,
        7,
        `Retail trade`
    ],
    [
        39,
        7,
        `Sales and maintenance of vehicles`
    ],
    [
        40,
        8,
        `Administrative and support services`
    ],
    [
        41,
        8,
        `Professional, scientific and technical activities`
    ],
    [
        42,
        8,
        `Real estate`
    ],
    [
        43,
        8,
        `Finance and insurance services`
    ],
    [
        44,
        9,
        `Health care network`
    ],
    [
        45,
        9,
        `Health programs and other services`
    ],
    [
        46,
        9,
        `Health care systems' management`
    ],
    [
        47,
        10,
        `0-Early childhood`
    ],
    [
        48,
        10,
        `1-Primary education`
    ],
    [
        49,
        10,
        `2-3- Secondary`
    ],
    [
        50,
        10,
        `4- Post secondary`
    ],
    [
        51,
        10,
        `5-8 Tertiary`
    ],
    [
        52,
        10,
        `Others -Non-formal education`
    ],
    [
        53,
        11,
        `Housing units`
    ],
    [
        54,
        11,
        `Collective living quarters`
    ],
    [
        55,
        12,
        `Tangible Cultural heritage`
    ],
    [
        56,
        12,
        `Intangible cultural heritage`
    ],
    [
        57,
        13,
        `Land Transportation`
    ],
    [
        58,
        13,
        `Air Transportation`
    ],
    [
        59,
        13,
        `Water transportation`
    ],
    [
        60,
        13,
        `Transportation supppor services`
    ],
    [
        61,
        13,
        `Postal and courier services`
    ],
    [
        62,
        14,
        `Electricity`
    ],
    [
        63,
        14,
        `Consumable fuels`
    ],
    [
        64,
        15,
        `Publishing`
    ],
    [
        65,
        15,
        `Telecommunications`
    ],
    [
        66,
        15,
        `Computer programming, consultancy and related`
    ],
    [
        67,
        15,
        `Information services`
    ],
    [
        68,
        15,
        `Others`
    ],
    [
        69,
        16,
        `Water sources- generation`
    ],
    [
        70,
        16,
        `Water treatment`
    ],
    [
        71,
        16,
        `Water distribution`
    ],
    [
        72,
        17,
        `Large scale sanitation`
    ],
    [
        73,
        17,
        `Small scale sanitation`
    ],
    [
        74,
        17,
        `Urban solid waste`
    ],
    [
        75,
        17,
        `Hazardous waste`
    ],
    [
        76,
        18,
        `Connective infrastructure`
    ],
    [
        77,
        18,
        `Protective infrastructure`
    ],
    [
        78,
        18,
        `Socio-economic structures`
    ],
    [
        79,
        18,
        `Community Water and sanitation lifelines`
    ],
    [
        80,
        18,
        `Community energy lifelines off-grid`
    ],
    [
        81,
        18,
        `Commnications community lifelines`
    ],
    [
        82,
        19,
        `Biodiversity`
    ],
    [
        83,
        19,
        `Natural Ressources`
    ],
    [
        84,
        19,
        `Ecosystem services`
    ],
    [
        85,
        20,
        `Gender inequalities`
    ],
    [
        86,
        20,
        `Gender-based violence`
    ],
    [
        87,
        20,
        `Public administration`
    ],
    [
        88,
        20,
        `Executive power`
    ],
    [
        89,
        20,
        `Legislative power`
    ],
    [
        90,
        20,
        `Judiciary power`
    ],
    [
        91,
        22,
        `Employment`
    ],
    [
        92,
        22,
        `Livelihoods`
    ],
    [
        93,
        22,
        `Social protection`
    ],
    [
        94,
        23,
        `Disaster management`
    ],
    [
        95,
        23,
        `Disaster Recovery`
    ],
    [
        96,
        23,
        `Disaster mitigation`
    ],
    [
        97,
        24,
        `Temporary - annual crops`
    ],
    [
        98,
        24,
        `Permanent- perennial crops`
    ],
    [
        99,
        25,
        `Animal production`
    ],
    [
        100,
        25,
        `Hunting and trapping`
    ],
    [
        101,
        26,
        `Silviculture`
    ],
    [
        102,
        26,
        `Logging`
    ],
    [
        103,
        26,
        `Gathering forest products`
    ],
    [
        104,
        27,
        `Marine aquaculture`
    ],
    [
        105,
        27,
        `Freshwater aquaculture`
    ],
    [
        106,
        28,
        `Marine fishing`
    ],
    [
        107,
        28,
        `Freshwater fishing`
    ],
    [
        108,
        29,
        `Mining of coal and lignite`
    ],
    [
        109,
        29,
        `Extraction of crude petroleum and natural gas`
    ],
    [
        110,
        29,
        `Mining of metal ores`
    ],
    [
        111,
        29,
        `Mining of  iron ores`
    ],
    [
        112,
        29,
        `Other mining and quarrying`
    ],
    [
        113,
        29,
        `Mining support service activities`
    ],
    [
        114,
        30,
        `Manufacture of food products`
    ],
    [
        115,
        30,
        `Manufacture of beverages`
    ],
    [
        116,
        30,
        `Manufacture of tobacco products`
    ],
    [
        117,
        30,
        `Manufacture of textiles`
    ],
    [
        118,
        30,
        `Manufacture of wearing apparel`
    ],
    [
        119,
        30,
        `Manufacture of leather and related products`
    ],
    [
        120,
        30,
        `Manufacture of wood and of products of wood and cork, except furniture, manufacture of articles of straw and plaiting materials`
    ],
    [
        121,
        30,
        `Manufacture of paper and paper products`
    ],
    [
        122,
        30,
        `Printing and reproduction of recorded media`
    ],
    [
        123,
        30,
        `Manufacture of coke and refined petroleum products`
    ],
    [
        124,
        30,
        `Manufacture of chemicals and chemical products`
    ],
    [
        125,
        30,
        `Manufacture of basic pharmaceutical products and pharmaceutical preparations`
    ],
    [
        126,
        30,
        `Manufacture of rubber and plastics products`
    ],
    [
        127,
        30,
        `Manufacture of other non metallic mineral products`
    ],
    [
        128,
        30,
        `Manufacture of basic metals`
    ],
    [
        129,
        30,
        `Manufacture of fabricated metal products`
    ],
    [
        130,
        30,
        `Manufacture of computer, electronic and optical products`
    ],
    [
        131,
        30,
        `Manufacture of electrical equipment`
    ],
    [
        132,
        30,
        `Manufacture of machinery and equipment`
    ],
    [
        133,
        30,
        `Manufacture of motor vehicles, trailers and semi trailers`
    ],
    [
        134,
        30,
        `Manufacture of other transport equipment`
    ],
    [
        135,
        30,
        `Manufacture of furniture`
    ],
    [
        136,
        30,
        `Other manufacturing`
    ],
    [
        137,
        30,
        `Repair and installation of machinery and equipment`
    ],
    [
        138,
        31,
        `Construction of buildings`
    ],
    [
        139,
        31,
        `Civil engineering`
    ],
    [
        140,
        31,
        `Specialized construction activities`
    ],
    [
        141,
        32,
        `Short-term accommodation in hotels, resort hotels, suite/apartment hotels, motels, motor hotels, guest houses, pensions, bed-and-breakfast units, visitor flats and bungalows, time-share units, holiday homes, chalets, housekeeping cottages and cabins, and youth hostel and mountain refuges`
    ],
    [
        142,
        32,
        `Accommodation in camping grounds, recreational vehicle parks and trailer parks`
    ],
    [
        143,
        32,
        `Accommodation in student residences, school dormitories, workers’ hostels, rooming and boarding houses`
    ],
    [
        144,
        32,
        `Other accomodation services`
    ],
    [
        145,
        33,
        `Provision of food service to customers in restaurants, cafeterias, fast food restaurants, pizza delivery, take out eating places, ice-cream truck vendors, mobile food carts, food preparation in market stalls`
    ],
    [
        146,
        33,
        `Event catering and other food-service activities`
    ],
    [
        147,
        33,
        `Beverage serving activities in bars, taverns, cocktail lounges, discotheques, beer parlors and pubs, coffee shops, fruit juice bars, and mobile beverage vendors.`
    ],
    [
        148,
        33,
        `Other food and beverage services`
    ],
    [
        149,
        34,
        `Retail travel agencies`
    ],
    [
        150,
        34,
        `Wholesale travel agencies`
    ],
    [
        151,
        34,
        `Online travel agencies`
    ],
    [
        152,
        34,
        `Tour operators`
    ],
    [
        153,
        35,
        `Sport and recreational activities`
    ],
    [
        154,
        35,
        `Cultural activities`
    ],
    [
        155,
        36,
        `Road passenger transport`
    ],
    [
        156,
        36,
        `Air passenger transport`
    ],
    [
        157,
        36,
        `water passenger transport`
    ],
    [
        158,
        36,
        `railway passenger transport`
    ],
    [
        159,
        37,
        `Wholesale on a fee or contract basis`
    ],
    [
        160,
        37,
        `Wholesale of agricultural raw materials and live animals`
    ],
    [
        161,
        37,
        `Wholesale of food, beverages and tobacco`
    ],
    [
        162,
        37,
        `Wholesale of household goods`
    ],
    [
        163,
        37,
        `Wholesale of machinery, equipment and supplies`
    ],
    [
        164,
        37,
        `Other specialized wholesale`
    ],
    [
        165,
        37,
        `Non-specialized wholesale trade`
    ],
    [
        166,
        37,
        `Other wholesade trade`
    ],
    [
        167,
        38,
        `Retail trade in stores`
    ],
    [
        168,
        38,
        `Retail trade non in stores`
    ],
    [
        169,
        38,
        `Other retail trade`
    ],
    [
        170,
        39,
        `Sale of motor vehicles`
    ],
    [
        171,
        39,
        `Maintenance and repair of motor vehicles`
    ],
    [
        172,
        39,
        `Sale of motor vehicle parts and accessories`
    ],
    [
        173,
        39,
        `Sale, maintenance and repair of motorcycles and related parts and accessories`
    ],
    [
        174,
        39,
        `Others`
    ],
    [
        175,
        40,
        `Rental and leasing activities`
    ],
    [
        176,
        40,
        `Employment activities`
    ],
    [
        177,
        40,
        `Security and investigation activities`
    ],
    [
        178,
        40,
        `Services to buildings and landscape activities`
    ],
    [
        179,
        40,
        `Office administrative, office support and other business support activities`
    ],
    [
        180,
        41,
        `legal and accounting activities`
    ],
    [
        181,
        41,
        `Activities of head offices, management consultancy activities`
    ],
    [
        182,
        41,
        `Architectural and engineering activities, technical testing and analysis`
    ],
    [
        183,
        41,
        `Scientific research and development`
    ],
    [
        184,
        41,
        `Other professional, scientific and technical activities`
    ],
    [
        185,
        41,
        `Veterinary activities`
    ],
    [
        186,
        42,
        `real estate with own or leased property`
    ],
    [
        187,
        42,
        `Real estate activities on a fee or contract basis`
    ],
    [
        188,
        43,
        `Monetary intermediation`
    ],
    [
        189,
        43,
        `Holding companies`
    ],
    [
        190,
        43,
        `Trusts, funds and similar financial entities`
    ],
    [
        191,
        43,
        `Other financing services`
    ],
    [
        192,
        43,
        `Insurance`
    ],
    [
        193,
        43,
        `Reinsurance`
    ],
    [
        194,
        43,
        `Pension funding`
    ],
    [
        195,
        43,
        `Activities auxiliary to financial service and insurance activities`
    ],
    [
        196,
        43,
        `Fund management activities`
    ],
    [
        197,
        44,
        `community-based`
    ],
    [
        198,
        44,
        `primary health care`
    ],
    [
        199,
        44,
        `secondary`
    ],
    [
        200,
        44,
        `tertiary levels`
    ],
    [
        201,
        44,
        `Other-non categorized`
    ],
    [
        202,
        45,
        `Telemedicine`
    ],
    [
        203,
        45,
        `Sexual and reproductive health`
    ],
    [
        204,
        45,
        `Health education`
    ],
    [
        205,
        45,
        `Emergency medical services`
    ],
    [
        206,
        45,
        `Environmental health`
    ],
    [
        207,
        45,
        `One health`
    ],
    [
        208,
        45,
        `Immunization programs`
    ],
    [
        209,
        45,
        `Mental health`
    ],
    [
        210,
        45,
        `Communicable diseases programs`
    ],
    [
        211,
        45,
        `Non-communicable diseases programs`
    ],
    [
        212,
        45,
        `Nutrition`
    ],
    [
        213,
        45,
        `Family planning`
    ],
    [
        214,
        45,
        `Health surveillance and early warning`
    ],
    [
        215,
        45,
        `Other health services`
    ],
    [
        216,
        46,
        `Health information systems`
    ],
    [
        217,
        47,
        `01 Early childhood educational development ( below 3)`
    ],
    [
        218,
        47,
        `Early childhood (02 Pre-primary - 3 to start primary)`
    ],
    [
        219,
        48,
        `Primary education`
    ],
    [
        220,
        49,
        `2- Lower secondary - middle school`
    ],
    [
        221,
        49,
        `3 Upper secondary / High school`
    ],
    [
        222,
        50,
        `General`
    ],
    [
        223,
        50,
        `Vocational`
    ],
    [
        224,
        51,
        `5 -Short-cycle tertiary education ( general or vocational)`
    ],
    [
        225,
        51,
        `6,7,8-Bachelors, Master, Phd ( academic or professional)`
    ],
    [
        226,
        52,
        `Adult education/ literacy programs`
    ],
    [
        227,
        52,
        `Community education`
    ],
    [
        228,
        52,
        `Continuing professional development programs`
    ],
    [
        229,
        52,
        `Others - Adult language centers`
    ],
    [
        230,
        52,
        `Others -lifelong learning`
    ],
    [
        231,
        52,
        `Other non-formal education`
    ],
    [
        232,
        53,
        `With all basic facilities`
    ],
    [
        233,
        53,
        `Conventional dwellings`
    ],
    [
        234,
        53,
        `Other housing units`
    ],
    [
        235,
        54,
        `Rooming houses and lodging`
    ],
    [
        236,
        54,
        `Institutions`
    ],
    [
        237,
        54,
        `Camps and workers quarters`
    ],
    [
        238,
        54,
        `Other collectiving living quarters`
    ],
    [
        239,
        55,
        `Built heritage`
    ],
    [
        240,
        55,
        `Cultural sites`
    ],
    [
        241,
        55,
        `Natural sites`
    ],
    [
        242,
        55,
        `Movable properties and collections`
    ],
    [
        243,
        55,
        `Repositories of heritage`
    ],
    [
        244,
        55,
        `Urban heritage`
    ],
    [
        245,
        55,
        `Other tangible heritage designations`
    ],
    [
        246,
        56,
        `landscapes`
    ],
    [
        247,
        56,
        `traditional knowledge`
    ],
    [
        248,
        56,
        `rituals`
    ],
    [
        249,
        56,
        `festivals`
    ],
    [
        250,
        56,
        `language`
    ],
    [
        251,
        56,
        `cultural practices`
    ],
    [
        252,
        57,
        `Road transport infrastructure`
    ],
    [
        253,
        57,
        `Railroad transport`
    ],
    [
        254,
        57,
        `Pipeline transport`
    ],
    [
        255,
        57,
        `Other land transport`
    ],
    [
        256,
        58,
        `Passenger air transport`
    ],
    [
        257,
        58,
        `Freight air transport`
    ],
    [
        258,
        59,
        `Sea and coastal`
    ],
    [
        259,
        59,
        `Inland water transport`
    ],
    [
        260,
        59,
        `Other water transportation`
    ],
    [
        261,
        60,
        `Warehousing and storage`
    ],
    [
        262,
        60,
        `Support activities for transportation`
    ],
    [
        263,
        60,
        `Other transportation support activities`
    ],
    [
        264,
        61,
        `Postal activities`
    ],
    [
        265,
        61,
        `Courier activities`
    ],
    [
        266,
        62,
        `Non Renewable`
    ],
    [
        267,
        62,
        `Renewable`
    ],
    [
        268,
        62,
        `Electricity Storage`
    ],
    [
        269,
        62,
        `Extra/ultra/high voltage`
    ],
    [
        270,
        62,
        `Medium voltage`
    ],
    [
        271,
        62,
        `Low voltage`
    ],
    [
        272,
        62,
        `Residential  and commercial network`
    ],
    [
        273,
        62,
        `Industrial network`
    ],
    [
        274,
        62,
        `Other specials network`
    ],
    [
        275,
        63,
        `Natural gas- upstream`
    ],
    [
        276,
        63,
        `Natural Gas processing`
    ],
    [
        277,
        63,
        `Natural Gas storage`
    ],
    [
        278,
        63,
        `Gas Distribution`
    ],
    [
        279,
        63,
        `Oil Manufacture/ upstream`
    ],
    [
        280,
        63,
        `Oil refinery`
    ],
    [
        281,
        63,
        `Oil strorage`
    ],
    [
        282,
        63,
        `Oil Distribution through mains`
    ],
    [
        283,
        63,
        `Coal Generation`
    ],
    [
        284,
        63,
        `Coal Distribution`
    ],
    [
        285,
        63,
        `Steam Generation`
    ],
    [
        286,
        63,
        `Steam Distribution`
    ],
    [
        287,
        63,
        `Hot water Generation`
    ],
    [
        288,
        63,
        `Hot water Distribution`
    ],
    [
        289,
        65,
        `Wired telecommunication activities`
    ],
    [
        290,
        65,
        `Wireless telecommunication activities`
    ],
    [
        291,
        65,
        `Satellite telecommunication activities`
    ],
    [
        292,
        66,
        `Other telecommunications activities`
    ],
    [
        293,
        69,
        `From  Surface water`
    ],
    [
        294,
        69,
        `From Ground water`
    ],
    [
        295,
        69,
        `From Soil water`
    ],
    [
        296,
        69,
        `Desalination`
    ],
    [
        297,
        69,
        `From Reclaimed`
    ],
    [
        298,
        69,
        `From Rainwater harvested`
    ],
    [
        299,
        69,
        `Other water sources`
    ],
    [
        300,
        70,
        `Physical water treatment`
    ],
    [
        301,
        70,
        `Chemical water treatment`
    ],
    [
        302,
        70,
        `Biological water treatment`
    ],
    [
        303,
        70,
        `Thermal water treatment`
    ],
    [
        304,
        70,
        `Other treatment system`
    ],
    [
        305,
        71,
        `Piped water distribution`
    ],
    [
        306,
        71,
        `Non-piped water distribution`
    ],
    [
        307,
        72,
        `Urban sewage system`
    ],
    [
        308,
        72,
        `Storm and runoff collection systems`
    ],
    [
        309,
        72,
        `Wastewater and sewage treatment facilities`
    ],
    [
        310,
        72,
        `pumping systems`
    ],
    [
        311,
        74,
        `Waste collection`
    ],
    [
        312,
        74,
        `Waste processing and treatment`
    ],
    [
        313,
        74,
        `Waste transportation`
    ],
    [
        314,
        74,
        `Waste disposal`
    ],
    [
        315,
        75,
        `Waste collection`
    ],
    [
        316,
        75,
        `Waste processing and treatment`
    ],
    [
        317,
        75,
        `Waste transportation`
    ],
    [
        318,
        75,
        `Waste disposal`
    ],
    [
        319,
        82,
        `Species`
    ],
    [
        320,
        82,
        `Habitats`
    ],
    [
        321,
        82,
        `Ecosystems`
    ],
    [
        322,
        82,
        `Landscapes`
    ],
    [
        323,
        83,
        `Land ( including soils)`
    ],
    [
        324,
        83,
        `Agricultural land`
    ],
    [
        325,
        83,
        `Primary forest`
    ],
    [
        326,
        83,
        `Freshwater`
    ],
    [
        327,
        83,
        `Other natural resources`
    ],
    [
        328,
        84,
        `Supporting services`
    ],
    [
        329,
        84,
        `Regulating Services`
    ],
    [
        330,
        84,
        `Provisioning services`
    ],
    [
        331,
        84,
        `Cultural services`
    ],
    [
        332,
        85,
        `Time-use`
    ],
    [
        333,
        85,
        `Access to ressources`
    ],
    [
        334,
        85,
        `Access to services`
    ],
    [
        335,
        85,
        `Livelihoods - production`
    ],
    [
        336,
        85,
        `Productive Asset ownership`
    ],
    [
        337,
        85,
        `Human mobility`
    ],
    [
        338,
        85,
        `Gender-based discrimination`
    ],
    [
        339,
        86,
        `Physical violence`
    ],
    [
        340,
        86,
        `Sexual violence`
    ],
    [
        341,
        86,
        `Psychological abuse`
    ],
    [
        342,
        86,
        `Economic abuse`
    ],
    [
        343,
        86,
        `Harmful traditional practices`
    ],
    [
        344,
        86,
        `Cyber or online abuse`
    ],
    [
        345,
        87,
        `Administration of the state`
    ],
    [
        346,
        87,
        `Regional - Decentralized Administration`
    ],
    [
        347,
        87,
        `Local administration`
    ],
    [
        348,
        88,
        `Government`
    ],
    [
        349,
        89,
        `Parlaments/ Congress/ Lower chamber`
    ],
    [
        350,
        89,
        `Upper Chamber/Senate`
    ],
    [
        351,
        90,
        `Courts`
    ],
    [
        352,
        90,
        `Tribunals`
    ],
    [
        353,
        91,
        `Employees`
    ],
    [
        354,
        91,
        `Self-employed`
    ],
    [
        355,
        91,
        `Gig workers/ Dependent contractor`
    ],
    [
        356,
        92,
        `Commerce livelihoods`
    ],
    [
        357,
        92,
        `Agriculture livelihoods`
    ],
    [
        358,
        92,
        `Service livelihoods`
    ],
    [
        359,
        92,
        `Handicraft livelihoods`
    ],
    [
        360,
        92,
        `Culture livelihoods`
    ],
    [
        361,
        92,
        `Tourism livelihoods`
    ],
    [
        362,
        92,
        `Industry livelihoods`
    ],
    [
        363,
        92,
        `Care livelihoods`
    ],
    [
        364,
        94,
        `Disaster response`
    ],
    [
        365,
        94,
        `Aid coordination`
    ],
    [
        366,
        94,
        `Hazard monitoring`
    ]
].map(([e, t, n])=>({
        id: e,
        parent: t,
        name: n,
        kids: []
    }));
Lj.forEach((e)=>{
    if (e.parent >= 0) {
        Lj[e.parent].kids.push(e.id);
    }
});
const Rj = (e)=>Lj[e].kids.flatMap((e)=>[
            e,
            ...Rj(e)
        ]);
const zj = (e)=>{
    if (Lj[e].parent >= 0) {
        return [
            Lj[e].parent,
            ...zj(Lj[e].parent)
        ];
    }
    return [];
};
function Ete({ value, onChange }) {
    let [n, setN] = _.useState(``);
    let [i, setI] = _.useState(()=>new Set);
    let o = new Set(value);
    let s = (e)=>Lj[e].name.toLowerCase().includes(n.toLowerCase());
    let c = (e)=>!n || s(e) || Rj(e).some(s);
    let l = (e)=>{
        let t = Rj(e);
        if (!t.length) {
            if (o.has(e)) {
                return `all`;
            }
            return `none`;
        }
        let length = t.filter((e)=>o.has(e)).length;
        if (length === 0) {
            return `none`;
        }
        if (length === t.length) {
            return `all`;
        }
        return `some`;
    };
    let u = (e)=>{
        let n = [
            e,
            ...Rj(e)
        ];
        let r = new Set(o);
        if (l(e) === `all`) {
            n.forEach((e)=>r.delete(e));
            zj(e).forEach((e)=>r.delete(e));
        } else {
            n.forEach((e)=>r.add(e));
            zj(e).forEach((e)=>{
                if (Rj(e).every((e)=>r.has(e))) {
                    r.add(e);
                }
            });
        }
        onChange([
            ...r
        ]);
    };
    let d = [
        ...o
    ].filter((e)=>!zj(e).some((e)=>o.has(e)));
    let FComponent = (e, t)=>{
        if (!c(e)) {
            return null;
        }
        let r = Lj[e];
        let o = n ? true : i.has(e);
        let s = l(e);
        return <li key={e}><div className={`flex items-center gap-1`} style={{
            paddingLeft: t * 20,
            minHeight: 32
        }}>{r.kids.length > 0 ? <Y className={`icon-btn`} style={{
            width: 28,
            height: 28
        }} aria-label={`${o ? `Collapse` : `Expand`} ${r.name}`} aria-expanded={o} onPress={()=>setI((t)=>{
                let n = new Set(t);
                if (n.has(e)) {
                    n.delete(e);
                } else {
                    n.add(e);
                }
                return n;
            })}>{o ? <Ok className={`i`} aria-hidden={`true`}/> : <Mk className={`i`} aria-hidden={`true`}/>}</Y> : <span style={{
            width: 28
        }}/>}<Cd className={`check`} isSelected={s === `all`} isIndeterminate={s === `some`} onChange={()=>u(e)}>{({ isIndeterminate })=><><span className={`box`}>{isIndeterminate ? <EA1 className={`i`} aria-hidden={`true`}/> : <Ek className={`i`} aria-hidden={`true`}/>}</span>{r.name}</>}</Cd></div>{o && r.kids.length > 0 && <ul className={`list-none`}>{r.kids.map((e)=>FComponent(e, t + 1))}</ul>}</li>;
    };
    return <div className={`flex flex-col gap-2`}><span className={`field-label`} id={`sectors-label`}>{`Sectors`}</span>{d.length > 0 && <ZA1Component label={`Selected sectors`} items={d.map((e)=>({
            id: String(e),
            name: Lj[e].name
        }))} onRemove={(e)=>{
        let n = new Set(o);
        [
            ...e
        ].forEach((e)=>{
            let t = Number(e);
            [
                t,
                ...Rj(t)
            ].forEach((e)=>n.delete(e));
            zj(t).forEach((e)=>n.delete(e));
        });
        onChange([
            ...n
        ]);
    }}/>}<JC1 className={`field`} aria-label={`Search sectors`} value={n} onChange={setN} onClear={()=>setN(``)}><Od className={`input w-full`} placeholder={`Search sectors`}/></JC1><ul aria-label={`Sector list`} className={`list-none rounded-md border border-border bg-surface px-2 py-1`} style={{
        maxHeight: `min(320px, 40vh)`,
        overflow: `auto`
    }}>{Lj.filter((e)=>e.parent < 0).map((e)=>FComponent(e.id, 0))}</ul></div>;
}
const Dte = {
    id: ``,
    type: ``,
    date: Nj,
    status: ``,
    coverage: ``,
    issuer: ``,
    text: ``,
    sectors: [],
    otherSectors: ``,
    files: []
};
const Bj = 10485760;
function VjComponent({ files, onChange, hideLabel }) {
    let [r, setR] = _.useState([]);
    return <div className={`flex flex-col gap-2`}>{!hideLabel && <span className={`field-label`}>{`Attachments`}</span>}{files.length > 0 && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Attachments`}>{files.map((n, r)=><li key={n.id} className={`flex flex-col gap-3 px-4 py-3 ${r ? `border-t border-border-subtle` : ``}`}><div className={`flex items-center justify-between gap-3`}><span className={`flex items-center gap-2 min-w-0`}><Kk className={`i shrink-0 text-fg-2`} aria-hidden={`true`}/><span className={`truncate`}>{n.name}</span></span><Y className={`icon-btn`} aria-label={`Remove ${n.name}`} onPress={()=>onChange(files.filter((e)=>e.id !== n.id))}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><PE className={`field`} value={n.title} onChange={(r)=>onChange(files.map((e)=>{
                if (e.id === n.id) {
                    return {
                        ...e,
                        title: r
                    };
                }
                return e;
            }))}><Oa className={`field-label`}><span className={`sr-only`}>{n.name}{`: `}</span>{`Title (optional)`}</Oa><Od className={`input w-full`} placeholder={`For example: Damaged bridge on Route 2`}/><So1 slot={`description`} className={`field-help`}>{`Shown instead of the file name.`}</So1></PE></li>)}</ul>}<div className={`flex flex-wrap items-center gap-3`}><Yx1 allowsMultiple onSelect={(n)=>{
        let r = Array.from(n || []);
        setR(r.filter((e)=>e.size > Bj).map((e)=>e.name));
        let a = r.filter((e)=>e.size <= Bj);
        onChange([
            ...files,
            ...a.map((e, t)=>({
                    id: `${Date.now()}-${t}`,
                    name: e.name,
                    title: ``,
                    size: e.size,
                    ext: (e.name.match(/\.([^.]+)$/) || [
                        ,
                        ``
                    ])[1].toUpperCase()
                }))
        ]);
    }}><QComponent variant={`secondary`} aria-describedby={`files-limit`}><OA1 className={`i`} aria-hidden={`true`}/>{`Add files`}</QComponent></Yx1><span id={`files-limit`} className={`text-fg-2`}>{`Up to 10 MB per file.`}</span></div>{r.length > 0 && <p className={`field-error`} role={`alert`}>{r.join(`, `)}{` `}{r.length > 1 ? `are` : `is`}{` larger than 10 MB and `}{r.length > 1 ? `were` : `was`}{` not added. Choose a smaller file.`}</p>}</div>;
}
function Ote({ cat, item, onClose, onSave, warn }) {
    let a = Ij[cat];
    let oRef = _.useRef(null);
    _.useEffect(()=>{
        oRef.current?.focus();
    }, []);
    let [s, setS] = _.useState(item || {
        ...Dte,
        id: `d${Date.now()}`
    });
    let [l, setL] = _.useState({});
    let d = (e)=>setS((t)=>({
                ...t,
                ...e
            }));
    return <div className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-4`} role={`group`} aria-labelledby={`form-${s.id}`}><h3 id={`form-${s.id}`} ref={oRef} tabIndex={-1} className={`font-medium outline-none`}>{item ? `Edit` : `Add`}{` `}{a.one}</h3><div className={`flex flex-col gap-4`}>{cat === `declaration` ? <EjComponent label={`Type`} value={s.type} onChange={(e)=>d({
            type: e
        })} placeholder={`For example: state of emergency`}/> : <div id={`ft-${s.id}`}><TjComponent label={`Type (required)`} items={a.types} value={s.type} placeholder={`Select type`} onChange={(e)=>{
        d({
            type: e
        });
        setL((e)=>({
                ...e,
                type: undefined
            }));
    }} help={l.type && undefined}/>{l.type && <p className={`field-error mt-1`} role={`alert`}>{l.type}</p>}</div>}<div id={`fd-${s.id}`}><OjComponent simple label={cat === `declaration` ? `Date (required)` : `Date`} value={s.date} onChange={(e)=>{
        d({
            date: e
        });
        setL((e)=>({
                ...e,
                date: undefined
            }));
    }} error={l.date}/></div>{cat === `declaration` && <TjComponent label={`Status`} items={Tte} value={s.status} placeholder={`Select status`} onChange={(e)=>d({
            status: e
        })}/>}{cat !== `assessment` && <EjComponent label={`Coverage`} value={s.coverage} onChange={(coverage)=>d({
            coverage
        })} placeholder={`For example: Ouest and Sud departments`}/>}{cat === `declaration` && <EjComponent label={`Issuing organization`} value={s.issuer} onChange={(issuer)=>d({
            issuer
        })}/>}<PE className={`field`} value={s.text} onChange={(e)=>d({
            text: e
        })}><Oa className={`field-label`}>{cat === `declaration` ? `Effects` : `Description`}</Oa><ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingBlock: 8
    }}/></PE>{cat === `assessment` && <><Ete value={s.sectors} onChange={(e)=>d({
            sectors: e
        })}/><EjComponent label={`Other sectors`} value={s.otherSectors} onChange={(otherSectors)=>d({
            otherSectors
        })} help={`Only if a sector is not in the list.`}/></>}<VjComponent files={s.files} onChange={(e)=>d({
            files: e
        })}/></div>{warn && <p className={`field-error`} role={`alert`}>{`Save or cancel this form before you continue.`}</p>}<div className={`flex flex-wrap justify-end gap-2`}><QComponent variant={`secondary`} onPress={onClose}>{`Cancel`}</QComponent><QComponent variant={`primary`} onPress={()=>{
        let t = {};
        if (cat !== `declaration` && !s.type) {
            t.type = `Select a type.`;
        }
        if (cat === `declaration` && !s.date.day) {
            t.date = `Enter the date of the declaration.`;
        }
        setL(t);
        if (Object.keys(t).length) {
            setTimeout(()=>document.getElementById(t.type ? `ft-${s.id}` : `fd-${s.id}`)?.querySelector(`button, input`)?.focus(), 0);
        } else {
            onSave(s);
        }
    }}>{item ? `Save changes` : `Save ${a.one}`}</QComponent></div></div>;
}
function Kte({ cat, items, editing, warn, onAdd, onEdit, onRemove, onSave, onCancel }) {
    let l = Ij[cat];
    return <section className={`flex flex-col gap-3`} aria-label={l.title}><div><h2 className={`t-section`}>{l.title}</h2><p className={`mt-1 text-fg-2`}>{l.help}</p></div>{items.length > 0 && !(editing && items.length === 1 && editing.id === items[0].id) && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={l.title}>{items.map((e, t)=>{
        if (editing && editing.id === e.id) {
            return null;
        }
        return <li key={e.id} className={`flex items-center justify-between gap-3 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><div className={`min-w-0 flex flex-col`}><span className={`truncate`}>{e.type || `Declaration`}</span><span className={`text-fg-2 text-xs`}>{[
            e.date.day && wj(e.date.day),
            e.status,
            e.coverage
        ].filter(Boolean).join(` - `) || `No further details`}</span></div><div className={`flex items-center gap-1`}><QComponent variant={`secondary`} onPress={()=>onEdit(e)} aria-label={`Edit ${e.type || `declaration`}`}>{`Edit`}</QComponent><Y className={`icon-btn`} aria-label={`Remove ${e.type || `declaration`}`} onPress={()=>onRemove(e.id)}><VA1 className={`i`} aria-hidden={`true`}/></Y></div></li>;
    })}</ul>}{editing && <Ote key={editing.id || `new`} warn={warn} cat={cat} item={editing.id ? editing : null} onClose={onCancel} onSave={onSave}/>}{!editing && <div><QComponent variant={`secondary`} onPress={onAdd}><OA1 className={`i`} aria-hidden={`true`}/>{l.add}</QComponent></div>}</section>;
}
function HjComponent({ items, compact }) {
    let n = items.filter(([, e])=>e && (!Array.isArray(e) || e.length));
    if (n.length) {
        return <dl className={`divide-y divide-border-subtle`}>{n.map(([e, n])=><div key={e} className={`review-row ${compact ? `review-row-compact py-2` : `py-3`}`}><dt className={`text-fg-2`}>{e}</dt><dd className={`min-w-0`}>{n}</dd></div>)}</dl>;
    }
    return <p className={`text-fg-2`}>{`Nothing added.`}</p>;
}
const Ate = (size)=>{
    if (size == null) {
        return ``;
    }
    if (size < 1048576) {
        return `${Math.max(1, Math.round(size / 1024))} KB`;
    }
    return `${(size / 1024 / 1024).toFixed(1)} MB`;
};
function UjComponent({ files }) {
    if (files.length) {
        return <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Attachments`}>{files.map((e, t)=><li key={e.id} className={`flex items-start gap-2 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><Kk className={`i shrink-0 text-fg-2 mt-0.5`} aria-hidden={`true`}/><span className={`flex flex-col min-w-0`}><span style={{
                overflowWrap: `anywhere`
            }}>{e.title || e.name}</span><span className={`text-fg-2 text-xs`} style={{
                overflowWrap: `anywhere`
            }}>{[
                e.title ? e.name : ``,
                e.ext,
                Ate(e.size)
            ].filter(Boolean).join(` · `)}</span></span></li>)}</ul>;
    }
    return <p className={`text-fg-2`}>{`Nothing added.`}</p>;
}
function WjComponent({ title, onEdit, children }) {
    return <section className={`flex flex-col gap-2`} aria-label={title}><div className={`flex items-center justify-between gap-3`}><h2 className={`t-section`}>{title}</h2><QComponent variant={`secondary`} onPress={onEdit} aria-label={`Edit ${title.toLowerCase()}`}>{`Edit`}</QComponent></div>{children}</section>;
}
function GjComponent({ items, label }) {
    return <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={label}>{items.map((e, t)=><li key={e.id} className={`flex flex-col gap-1 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><span className={`text-fg`} style={{
            overflowWrap: `anywhere`
        }}>{e.name}</span><span className={`text-fg-2 text-xs`} style={{
            overflowWrap: `anywhere`
        }}>{xj(e)}</span></li>)}</ul>;
}
function KjComponent({ items, label }) {
    let n = [
        [
            `Hazardous events`,
            items.filter((e)=>e.kind === `Hazardous event`)
        ],
        [
            `Disaster events`,
            items.filter((e)=>e.kind === `Disaster event`)
        ]
    ].filter(([, e])=>e.length);
    if (n.length) {
        return <div className={`flex flex-col gap-4`}>{n.map(([e, n])=><div key={e} className={`flex flex-col gap-2`}><h3 className={`field-label`}>{e}{` (`}{n.length}{`)`}</h3><GjComponent items={n} label={`${label}: ${e}`}/></div>)}</div>;
    }
    return null;
}
const qj = (e)=>e.map((e)=>[
            ...bj,
            ...Sj,
            ...Cj
        ].find((t)=>t.id === e)).filter(Boolean).sort((e, t)=>new Date(t.date) - new Date(e.date));
const Jj = (e)=>{
    if (Fj(e)) {
        if (e.prec === `day`) {
            return wj(e.day) + (e.time ? ` at ${e.time}` : ``);
        }
        if (e.prec === `month`) {
            return `${e.month} ${e.year}`;
        }
        return e.year;
    }
    return ``;
};
const Yj = [
    `Amara`,
    `Luc`,
    `Marie`,
    `Jean`,
    `Fatima`,
    `Pedro`,
    `Ana`,
    `Kofi`,
    `Mei`,
    `Rahul`,
    `Sofia`,
    `Daniel`
];
const Xj = [
    `Okafor`,
    `Pierre`,
    `Santos`,
    `Nguyen`,
    `Haddad`,
    `Ramirez`,
    `Mensah`,
    `Tanaka`,
    `Singh`,
    `Costa`
];
const Zj = [
    `Red Cross Haiti`,
    `Red Cross Haiti`,
    `Civil Protection Dominican Republic`,
    `Ministry of Environment Jamaica`,
    `National Disaster Office Cuba`
];
const Qj = Array.from({
    length: 60
}, (e, t)=>{
    let n = `${Yj[t % Yj.length]} ${Xj[(t * 7 + 3) % Xj.length]}`;
    return {
        id: `v${t}`,
        name: n,
        email: `${n.toLowerCase().replace(` `, `.`)}${t}@example.org`,
        org: Zj[t % Zj.length]
    };
});
const $j = [
    `v0`,
    `v5`,
    `v10`
];
const jte = (name)=>name.split(` `).map((e)=>e[0]).join(``).slice(0, 2);
function Mte({ value, onChange, org }) {
    let [r, setR] = _.useState(``);
    let [a, setA] = _.useState(true);
    let s = Qj.filter((e)=>!a || e.org === org);
    let c = r ? s.filter((e)=>`${e.name} ${e.email} ${e.org}`.toLowerCase().includes(r.toLowerCase())) : s.filter((e)=>$j.includes(e.id)).concat(s.filter((e)=>!$j.includes(e.id)));
    let l = c.slice(0, 8);
    let u = Qj.filter((t)=>value.includes(t.id));
    return <div className={`flex flex-col gap-4`}><JC1 className={`field`} aria-label={`Search validators`} value={r} onChange={setR} onClear={()=>setR(``)}><Od className={`input w-full`} placeholder={`Search by name, email or organisation`}/></JC1><Cd className={`check`} isSelected={a} onChange={setA}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{`Only validators in `}{org}</Cd><div><p className={`text-fg-2 text-xs mb-2`}>{!r && l.length > 0 ? `Recently used first. ` : ``}{`Not sure who to choose? Ask your team lead who checks your records.`}</p><Om aria-label={`Validators`} selectionMode={`multiple`} selectedKeys={new Set(value)} onSelectionChange={(e)=>onChange([
            ...e
        ])} items={l} className={`v-list`} renderEmptyState={()=><span className={`text-fg-2 p-3 block`}>{s.length === 0 ? `No validators in ${org}. Turn off the filter to see everyone.` : `No validators match your search.`}</span>}>{(e)=><Mm id={e.id} textValue={e.name} className={`v-row`}>{({ isSelected })=><><span className={`initials`} aria-hidden={`true`}>{jte(e.name)}</span><span className={`flex flex-1 flex-col min-w-0 text-left`}><span className={`text-fg`}>{e.name}</span><span className={`text-fg-2 text-xs truncate`} title={`${e.email} - ${e.org}`}>{e.email}{` - `}{e.org}</span></span><span className={`check`} data-selected={isSelected ? `` : undefined} aria-hidden={`true`}><span className={`box`}>{isSelected && <Ek className={`i`}/>}</span></span></>}</Mm>}</Om><p className={`text-fg-2 text-xs mt-2`} aria-live={`polite`}>{r ? c.length > l.length ? `Showing ${l.length} of ${c.length}. Keep typing to narrow the list.` : `${c.length} found.` : `${s.length} validators${a ? ` in ${org}` : ``}. Search to find others.`}</p></div>{u.length > 0 && <div className={`flex flex-col gap-1`}><ZA1Component label={`Selected validators`} items={u.map((e)=>({
            id: e.id,
            name: e.name
        }))} onRemove={(n)=>onChange(value.filter((e)=>!n.has(e)))}/></div>}</div>;
}
function EM1Component({ isOpen, onClose, onConfirm, admin, org, noun = `event`, many, noDraft }) {
    let c = many ? `the ${many} records` : `the ${noun}`;
    let l = many ? `these ${many} records` : `this ${noun}`;
    let [u, setU] = _.useState(`submit`);
    let [f, setF] = _.useState([]);
    let [m, setM] = _.useState(false);
    let [g, setG] = _.useState(`options`);
    _.useEffect(()=>{
        if (isOpen) {
            setU(`submit`);
            setF([]);
            setM(false);
            setG(`options`);
        }
    }, [
        isOpen
    ]);
    let y = [
        {
            id: `submit`,
            title: `Submit for validation`,
            text: `Send ${c} to validators to review.`
        },
        ...admin ? [
            {
                id: `validate`,
                title: `Validate`,
                text: `Mark ${c} as validated now, without sending ${many ? `them` : `it`} to a validator.`
            }
        ] : [],
        ...noDraft ? [] : [
            {
                id: `draft`,
                title: `Save as draft`,
                text: `Finish it later. Only you can see a draft.`
            }
        ]
    ];
    let b = u === `draft` ? `Save as draft` : u === `validate` ? m ? `Validate and publish` : `Validate` : `Submit for validation`;
    let x = u === `submit` && f.length === 0;
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }} isDismissable={false}><ES className={`modal`} style={{
        width: `min(${g === `validators` ? 640 : 560}px, 100%)`
    }}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><div className={`flex items-center gap-2 min-w-0`}>{g === `validators` && <Y className={`icon-btn`} aria-label={`Back to save or submit`} onPress={()=>setG(`options`)}><Bk1 className={`i`} aria-hidden={`true`}/></Y>}<Ao1 slot={`title`} className={`t-section`}>{g === `validators` ? `Select validators` : `Save or submit ${l}`}</Ao1></div><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-4`} style={{
            maxHeight: `min(640px, 75vh)`,
            overflow: `auto`
        }}>{g === `validators` ? <Mte value={f} onChange={setF} org={org}/> : <VS aria-label={`What to do with ${l}`} value={u} onChange={setU} className={`flex flex-col gap-2`}>{y.map((e)=><div key={e.id} className={`rounded-md border bg-surface ${u === e.id ? `border-accent` : `border-border`}`}><HS value={e.id} className={`flex items-start gap-3 p-4 cursor-default rounded-md data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2`}><span className={`dot mt-0.5 shrink-0`} style={u === e.id ? {
                border: `5px solid var(--accent)`
            } : undefined} aria-hidden={`true`}/><span className={`flex flex-col`}><span className={`font-medium`}>{e.title}</span>{u === e.id && <span className={`text-fg-2`}>{e.text}</span>}</span></HS>{u === e.id && e.id === `validate` && <div className={`px-4 pb-4`} style={{
                paddingLeft: 44
            }}><Cd className={`check`} isSelected={m} onChange={setM}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{`Also publish to UNDRR's global database`}</Cd></div>}{u === e.id && e.id === `submit` && <div className={`flex flex-col gap-2 px-4 pb-4`} style={{
                paddingLeft: 44
            }}><span className={`field-label`}>{`Validators (required)`}</span>{f.length > 0 && <p className={`text-fg`}>{Qj.filter((e)=>f.includes(e.id)).map((e)=>e.name).join(`, `)}</p>}<div><QComponent variant={`secondary`} onPress={()=>setG(`validators`)}>{f.length ? `Change validators` : `Select validators`}</QComponent></div>{f.length === 0 && <p className={`field-help`}>{`Choose at least one validator to continue.`}</p>}</div>}</div>)}</VS>}</div><div className={`modal-foot`}>{g === `validators` ? <><QComponent variant={`secondary`} onPress={()=>setG(`options`)}>{`Back`}</QComponent><QComponent variant={`primary`} isDisabled={f.length === 0} onPress={()=>setG(`options`)}>{`Done`}</QComponent></> : <><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} isDisabled={x} onPress={()=>{
            onConfirm(u, b);
            close();
        }}>{b}</QComponent></>}</div></>}</P_></ES></OS>;
}
function Nte({ onClose, onSave, notify, org }) {
    let [i, setI] = _.useState(0);
    let [o, setO] = _.useState({
        name: ``,
        otherName: ``,
        nationalId: ``,
        glide: ``,
        type: ``,
        cluster: ``,
        hazard: ``,
        hq: ``,
        start: Nj,
        end: Nj,
        areas: [],
        footprints: [],
        causes: [],
        effects: [],
        records: [],
        response: [],
        assessment: [],
        declaration: [],
        files: []
    });
    let [c, setC] = _.useState({});
    let [u, setU] = _.useState(false);
    let [f, setF] = _.useState(false);
    let [m, setM] = _.useState(false);
    let [g, setG] = _.useState({
        cat: null,
        item: null
    });
    let [y, setY] = _.useState(false);
    let [warn, setWarn] = _.useState(false);
    let [C, setC_1] = _.useState(false);
    let T = ()=>{
        if (g.cat) {
            setWarn(true);
            return true;
        }
        return false;
    };
    _.useEffect(()=>{
        setWarn(false);
    }, [
        g.cat,
        i
    ]);
    let E = (e)=>setO((t)=>({
                ...t,
                ...e
            }));
    let D = o.type ? Object.keys(gj[o.type]) : [];
    let O = _j.filter((e)=>(!o.type || e.type === o.type) && (!o.cluster || e.cluster === o.cluster) && e.hazard.toLowerCase().includes(o.hq.toLowerCase())).slice(0, 6);
    let k = ()=>{
        let e = {};
        if (!o.name.trim()) {
            e.name = `Enter the national name of the disaster event.`;
        }
        if (o.start.prec === `day` && o.start.time && !o.start.day) {
            e.start = `Enter a full date to add a time.`;
        }
        if (o.end.prec === `day` && o.end.time && !o.end.day) {
            e.end = `Enter a full date to add a time.`;
        }
        if (Fj(o.end) && !Fj(o.start)) {
            e.start = `Enter a start date when the end date has a value.`;
        }
        if (Fj(o.start) && Fj(o.end) && o.start.prec === o.end.prec && Pj(o.end) < Pj(o.start)) {
            e.end = `The end date cannot be before the start date.`;
        }
        [
            [
                `start`,
                o.start
            ],
            [
                `end`,
                o.end
            ]
        ].forEach(([t, n])=>{
            if (n.prec === `month` && n.year && !n.month) {
                e[t] = e[t] || `Select a month.`;
            }
            if (n.prec === `month` && n.month && !n.year) {
                e[t] = e[t] || `Enter a year.`;
            }
        });
        setC(e);
        if (e.name) {
            setTimeout(()=>document.getElementById(`event-name-field`)?.querySelector(`input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let A = (e)=>{
        setI(e);
        if (e === 3) {
            setC_1(false);
        }
        window.scrollTo(0, 0);
    };
    let j = ()=>{
        if (!T()) {
            if (i !== 0 || k()) {
                A(Math.min(3, i + 1));
            }
        }
    };
    let M = ()=>{
        if (!T()) {
            A(Math.max(0, i - 1));
        }
    };
    let N = ()=>{
        if (!T()) {
            if (i !== 0 || k()) {
                A(3);
            }
        }
    };
    let P = (e)=>{
        setC_1(true);
        A(e);
    };
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{`Add disaster event`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{i + 1}{` of 4: `}{hj[i]}{` (`}{Cte[i].toLowerCase()}{`)`}</p></div><div className={`form-stepper pb-8`}><GAComponent label={`Add disaster event steps`} steps={hj} current={i}/></div><div className={`flex flex-col gap-8`}>{i === 0 && <><Kj1Component title={`Event`} help={`General information about the disaster event.`}><div id={`event-name-field`}><EjComponent label={`National name`} required value={o.name} onChange={(e)=>{
        E({
            name: e
        });
        setC((e)=>({
                ...e,
                name: undefined
            }));
    }} placeholder={`For example: Hurricane Matthew`} error={c.name}/></div><EjComponent label={`Name in global or regional databases`} value={o.otherName} onChange={(otherName)=>E({
            otherName
        })} help={`Only if the event has another name there.`}/><div className={`flex flex-wrap gap-4`}><div className={`flex-1`} style={{
        minWidth: 220
    }}><EjComponent label={`National disaster ID`} value={o.nationalId} onChange={(e)=>E({
            nationalId: e
        })}/></div><div className={`flex-1`} style={{
        minWidth: 220
    }}><EjComponent label={`GLIDE number`} value={o.glide} onChange={(glide)=>E({
            glide
        })} help={`A globally unique number used to find the event in international disaster systems.`}/></div></div><div className={`field`}><span className={`field-label`}>{`Recording organization`}</span><p className={`text-fg`}>{org}</p></div></Kj1Component><KAComponent/><Kj1Component title={`Hazard and timing`} help={`The hazard as observed, and when the event happened.`}><div className={`flex flex-wrap gap-4`}><div className={`flex-1`} style={{
        minWidth: 220
    }}><TjComponent label={`Hazard type`} items={Object.keys(gj)} value={o.type} placeholder={`Select hazard type`} onChange={(e)=>E({
            type: e,
            cluster: ``,
            hazard: ``,
            hq: ``
        })}/></div><div className={`flex-1`} style={{
        minWidth: 220
    }}><TjComponent label={`Hazard cluster`} items={D} value={o.cluster} placeholder={o.type ? `Select hazard cluster` : `Select a type first`} disabled={!o.type} onChange={(e)=>E({
            cluster: e,
            hazard: ``,
            hq: ``
        })}/></div></div><div className={`flex flex-col gap-2`}><JC1 className={`field`} value={o.hazard || o.hq} onChange={(hq_1)=>E({
            hq: hq_1,
            hazard: ``
        })} onClear={()=>E({
            hq: ``,
            hazard: ``
        })}><Oa className={`field-label`}>{`Specific hazard`}</Oa><Od className={`input w-full`} placeholder={`Search, for example flash flood`}/></JC1>{o.hq && !o.hazard && <Om aria-label={`Matching hazards`} className={`menu-list rounded-md border border-border bg-surface`} items={O.map((e)=>({
            ...e,
            id: e.hazard
        }))} renderEmptyState={()=><span className={`text-fg-2 p-2`}>{`No hazard matches.`}</span>} onAction={(e)=>{
        let t = _j.find((t)=>t.hazard === e);
        E({
            type: t.type,
            cluster: t.cluster,
            hazard: t.hazard,
            hq: ``
        });
    }}>{(e)=><Mm id={e.id} textValue={e.hazard} className={`menu-item`}><span className={`flex flex-col`}><span>{e.hazard}</span><span className={`text-fg-2 text-xs`}>{e.type}{` > `}{e.cluster}</span></span></Mm>}</Om>}</div><div className={`flex flex-col gap-6`}><OjComponent label={`Start date`} value={o.start} onChange={(e)=>{
        E({
            start: e
        });
        setC((e)=>({
                ...e,
                start: undefined
            }));
    }} error={c.start}/><OjComponent label={`End date`} value={o.end} onChange={(e)=>{
        E({
            end: e
        });
        setC((e)=>({
                ...e,
                end: undefined
            }));
    }} error={c.end}/></div></Kj1Component><KAComponent/><Kj1Component title={`Location`} help={`Where the disaster event was experienced.`}><div className={`flex flex-col gap-2`}><span className={`field-label`}>{`Geographic levels`}</span><p className={`field-help`}>{`The areas affected, for example a district.`}</p>{o.areas.length > 0 && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Selected geographic levels`}>{o.areas.map((e, t)=>{
        let n = e.split(` > `);
        return <li key={e} className={`flex items-center justify-between gap-3 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><span className={`flex flex-col gap-1 min-w-0`}><span className={`text-fg`} style={{
            overflowWrap: `anywhere`
        }}>{n[n.length - 1]}</span>{n.length > 1 && <span className={`text-fg-2 text-xs`}>{n.slice(0, -1).join(` > `)}</span>}</span><Y className={`icon-btn`} aria-label={`Remove ${e}`} onPress={()=>E({
                areas: o.areas.filter((t)=>t !== e)
            })}><VA1 className={`i`} aria-hidden={`true`}/></Y></li>;
    })}</ul>}<div><QComponent variant={`secondary`} onPress={()=>setU(true)}><OA1 className={`i`} aria-hidden={`true`}/>{o.areas.length ? `Change geographic levels` : `Select geographic levels`}</QComponent></div></div><div className={`flex flex-col gap-2`}><span className={`field-label`}>{`Spatial footprint`}</span><p className={`field-help`}>{`The exact area affected, drawn on a map. Only if you have one.`}</p>{o.footprints.length > 0 && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Spatial footprints`}>{o.footprints.map((e, t)=><li key={e.id} className={`flex items-center justify-between gap-3 px-4 py-3 ${t ? `border-t border-border-subtle` : ``}`}><span className={`flex flex-col gap-1 min-w-0`}><span className={`truncate`}>{e.title}</span>{e.summary && <span className={`text-fg-2 text-xs`}>{e.summary}</span>}</span><span className={`flex items-center gap-1 shrink-0`}><QComponent variant={`secondary`} aria-label={`Edit ${e.title}`} onPress={()=>setF(e)}>{`Edit`}</QComponent><Y className={`icon-btn`} aria-label={`Remove ${e.title}`} onPress={()=>E({
                footprints: o.footprints.filter((t)=>t.id !== e.id)
            })}><VA1 className={`i`} aria-hidden={`true`}/></Y></span></li>)}</ul>}<div><QComponent variant={`secondary`} onPress={()=>setF(true)}><OA1 className={`i`} aria-hidden={`true`}/>{o.footprints.length ? `Add another spatial footprint` : `Add spatial footprint`}</QComponent></div></div></Kj1Component></>}{i === 1 && <><MjComponent title={`Caused by`} help={`Events that caused this event, if any.`} empty={`No events added yet.`} selected={o.causes} onChange={(causes)=>E({
            causes
        })} pickerTitle={`Add events that caused this one`} pickerHelp={`Select hazardous events and disaster events.`} sources={[
        {
            items: bj,
            addLabel: `Add hazardous event`,
            menuLabel: `Hazardous event`,
            groupLabel: `Hazardous events`,
            pickerTitle: `Add hazardous events`,
            pickerHelp: `Choose the hazards that caused this event.`
        },
        {
            items: Sj,
            addLabel: `Add disaster event`,
            menuLabel: `Disaster event`,
            groupLabel: `Disaster events`,
            pickerTitle: `Add disaster events`,
            pickerHelp: `Choose the disaster events that caused this event.`
        }
    ]}/><KAComponent/><MjComponent title={`Led to`} help={`Events that this event led to, if any.`} empty={`No events added yet.`} selected={o.effects} onChange={(effects)=>E({
            effects
        })} pickerTitle={`Add events this event led to`} pickerHelp={`Select hazardous events and disaster events.`} sources={[
        {
            items: bj,
            addLabel: `Add hazardous event`,
            menuLabel: `Hazardous event`,
            groupLabel: `Hazardous events`,
            pickerTitle: `Add hazardous events`,
            pickerHelp: `Choose the hazards that this event led to.`
        },
        {
            items: Sj,
            addLabel: `Add disaster event`,
            menuLabel: `Disaster event`,
            groupLabel: `Disaster events`,
            pickerTitle: `Add disaster events`,
            pickerHelp: `Choose the disaster events that this event led to.`
        }
    ]}/><KAComponent/><MjComponent title={`Disaster records`} help={`The impact records that belong to this event: damages, losses, human effects, non-economic losses and disruptions.`} empty={`No records added yet.`} selected={o.records} onChange={(records)=>E({
            records
        })} pickerTitle={`Add disaster records`} pickerHelp={`Select the records that describe the impact of this event.`} sources={[
        {
            items: Cj,
            addLabel: `Add records`,
            pickerTitle: `Add disaster records`,
            pickerHelp: `Choose the records that describe the impact of this event.`
        }
    ]}/></>}{i === 2 && <>{[
        `response`,
        `assessment`,
        `declaration`
    ].map((e, t)=><_.Fragment key={e}>{t > 0 && <KAComponent/>}<Kte cat={e} items={o[e]} warn={warn} editing={g.cat === e ? g.item || {} : null} onAdd={()=>setG({
                cat: e,
                item: null
            })} onEdit={(item)=>setG({
                cat: e,
                item
            })} onRemove={(t)=>E({
                [e]: o[e].filter((e)=>e.id !== t)
            })} onCancel={()=>setG({
                cat: null,
                item: null
            })} onSave={(t)=>{
            E({
                [e]: o[e].some((e)=>e.id === t.id) ? o[e].map((e)=>{
                    if (e.id === t.id) {
                        return t;
                    }
                    return e;
                }) : [
                    ...o[e],
                    t
                ]
            });
            setG({
                cat: null,
                item: null
            });
        }}/></_.Fragment>)}<KAComponent/><section className={`flex flex-col gap-3`} aria-label={`Attachments`}><div><h2 className={`t-section`}>{`Attachments`}</h2><p className={`mt-1 text-fg-2`}>{`Documents that relate to the event as a whole.`}</p></div><VjComponent hideLabel files={o.files} onChange={(e)=>E({
            files: e
        })}/></section></>}{i === 3 && <><WjComponent title={`Basic information`} onEdit={()=>P(0)}><HjComponent items={[
        [
            `National name`,
            o.name
        ],
        [
            `Other name`,
            o.otherName
        ],
        [
            `National disaster ID`,
            o.nationalId
        ],
        [
            `GLIDE number`,
            o.glide
        ],
        [
            `Recording organization`,
            org
        ],
        [
            `Hazard`,
            [
                o.type,
                o.cluster,
                o.hazard
            ].filter(Boolean).join(` > `)
        ],
        [
            `Start date`,
            Jj(o.start)
        ],
        [
            `End date`,
            Jj(o.end)
        ],
        [
            `Geographic levels`,
            o.areas.join(`, `)
        ],
        [
            `Spatial footprint`,
            o.footprints.map((e)=>e.title).join(`, `)
        ]
    ]}/></WjComponent><KAComponent/><WjComponent title={`Linked records and events`} onEdit={()=>P(1)}><HjComponent items={[
        [
            `Caused by`,
            o.causes.length > 0 && <KjComponent label={`Caused by`} items={qj(o.causes)}/>
        ],
        [
            `Led to`,
            o.effects.length > 0 && <KjComponent label={`Led to`} items={qj(o.effects)}/>
        ],
        [
            `Disaster records`,
            o.records.length > 0 && <GjComponent label={`Disaster records`} items={qj(o.records)}/>
        ]
    ]}/></WjComponent><KAComponent/><WjComponent title={`Additional details`} onEdit={()=>P(2)}><HjComponent items={[
        ...[
            `response`,
            `assessment`,
            `declaration`
        ].map((e)=>[
                Ij[e].title,
                o[e].map((e)=><div key={e.id}>{e.type || `Declaration`}{` `}<span className={`text-fg-2`}>{[
                        e.date.day && wj(e.date.day),
                        e.status
                    ].filter(Boolean).join(` - `)}</span></div>)
            ]),
        [
            `Attachments`,
            o.files.length > 0 && <UjComponent files={o.files}/>
        ]
    ]}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>setM(true)}>{`Cancel`}</QComponent><div className={`flex flex-wrap items-center gap-2`}>{i < 3 && <QComponent variant={`secondary`} onPress={()=>{
        if (!T()) {
            if (o.name.trim()) {
                notify(`${o.name.trim()} was saved as a draft.`);
                onSave?.(o);
                onClose();
            } else {
                k();
            }
        }
    }}>{`Save as draft`}</QComponent>}{i > 0 && <QComponent variant={`secondary`} onPress={M}>{`Back`}</QComponent>}{i < 3 ? C ? <><QComponent variant={`secondary`} onPress={j}>{`Next`}</QComponent><QComponent variant={`primary`} onPress={N}>{`Back to review`}</QComponent></> : <QComponent variant={`primary`} onPress={j}>{`Next`}</QComponent> : <QComponent variant={`primary`} onPress={()=>setY(true)}>{`Save or submit`}</QComponent>}</div></div></div><AjComponent isOpen={u} value={o.areas} onClose={()=>setU(false)} onApply={(e)=>E({
            areas: e
        })}/><Mj1Component areas={o.areas} isOpen={!!f} initial={f === true ? null : f} onClose={()=>setF(false)} onAdd={(e)=>E({
            footprints: o.footprints.some((t)=>t.id === e.id) ? o.footprints.map((t)=>{
                if (t.id === e.id) {
                    return e;
                }
                return t;
            }) : [
                ...o.footprints,
                e
            ]
        })}/><EM1Component isOpen={y} admin org={org} onClose={()=>setY(false)} onConfirm={(r, i)=>{
        let uuid = crypto.randomUUID();
        notify(`${o.name.trim()} was ${r === `draft` ? `saved as a draft` : r === `submit` ? `submitted for validation` : /publish/i.test(i) ? `validated and published` : `validated`}. Event ID ${uuid.slice(0, 5)}.`);
        onSave?.({
            ...o,
            uuid
        }, r, i);
        onClose();
    }}/><OS className={`scrim`} isOpen={m} onOpenChange={(e)=>{
        if (!e) {
            setM(false);
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Discard this event?`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{`Your changes are lost unless you save them as a draft.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Keep editing`}</QComponent><QComponent variant={`secondary`} onPress={()=>{
            close();
            if (o.name.trim()) {
                notify(`${o.name.trim()} was saved as a draft.`);
                onSave?.(o);
                onClose();
            } else {
                setI(0);
                k();
            }
        }}>{`Save as draft`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            close();
            onClose();
        }}>{`Discard and exit`}</QComponent></div></>}</P_></ES></OS></Er1Component>;
}
const tM = [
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
const Pte = Object.fromEntries(tM.map((e)=>[
        e.id,
        e.tone
    ]));
const nM = {
    Hydrometeorological: {
        Flood: [
            `Riverine flood`,
            `Flash flood`,
            `Coastal flood`
        ],
        Storm: [
            `Tropical cyclone`,
            `Convective storm`
        ],
        Drought: [
            `Meteorological drought`
        ]
    },
    Geological: {
        Earthquake: [
            `Ground shaking`,
            `Tsunami`
        ],
        "Mass movement": [
            `Landslide`,
            `Rockfall`
        ]
    },
    Biological: {
        Epidemic: [
            `Cholera`,
            `Dengue`
        ]
    }
};
const rM = [];
Object.entries(nM).forEach(([e, t])=>{
    Object.entries(t).forEach(([t, n])=>{
        rM.push({
            id: `${e}|${t}`,
            type: e,
            cluster: t,
            hazard: `All`,
            name: t
        });
        n.forEach((n)=>rM.push({
                id: `${e}|${t}|${n}`,
                type: e,
                cluster: t,
                hazard: n,
                name: n
            }));
    });
});
const iM = `Red Cross Haiti`;
const Fte = [
    `DGPC Haiti`,
    `Ministry of Interior`,
    `Red Cross Haiti`,
    `Ministry of Agriculture`,
    `Statistics Office`
];
const aM = [
    [
        `Hurricane Matthew`,
        `Hydrometeorological`,
        `Storm`,
        `Tropical cyclone`,
        0,
        `2016-10-04`,
        `Published`,
        41
    ],
    [
        `Earthquake in the south-west`,
        `Geological`,
        `Earthquake`,
        `Ground shaking`,
        1,
        `2021-08-14`,
        `Published`,
        63
    ],
    [
        `Tropical Storm Laura`,
        `Hydrometeorological`,
        `Storm`,
        `Tropical cyclone`,
        0,
        `2020-08-23`,
        `Validated`,
        12
    ],
    [
        `Flash floods in Les Cayes`,
        `Hydrometeorological`,
        `Flood`,
        `Flash flood`,
        2,
        `2023-06-03`,
        `Waiting for validation`,
        9
    ],
    [
        `Cholera outbreak, Artibonite`,
        `Biological`,
        `Epidemic`,
        `Cholera`,
        3,
        `2022-10-02`,
        `Needs revision`,
        17
    ],
    [
        `Landslide in Petion-Ville`,
        `Geological`,
        `Mass movement`,
        `Landslide`,
        1,
        `2024-05-19`,
        `Draft`,
        0
    ],
    [
        `Drought in the north-west`,
        `Hydrometeorological`,
        `Drought`,
        `Meteorological drought`,
        3,
        `2019-04-11`,
        `Published`,
        22
    ],
    [
        `Hurricane Grace`,
        `Hydrometeorological`,
        `Storm`,
        `Tropical cyclone`,
        0,
        `2021-08-17`,
        `Validated`,
        28
    ],
    [
        `River flooding in Gonaives`,
        `Hydrometeorological`,
        `Flood`,
        `Riverine flood`,
        2,
        `2018-11-06`,
        `Published`,
        15
    ],
    [
        `Dengue outbreak, Ouest`,
        `Biological`,
        `Epidemic`,
        `Dengue`,
        4,
        `2024-09-22`,
        `Draft`,
        2
    ],
    [
        `Coastal flooding in Jacmel`,
        `Hydrometeorological`,
        `Flood`,
        `Coastal flood`,
        1,
        `2025-07-30`,
        `Waiting for validation`,
        6
    ],
    [
        `Tropical Storm Isaac`,
        `Hydrometeorological`,
        `Storm`,
        `Tropical cyclone`,
        0,
        `2012-08-25`,
        `Published`,
        19
    ],
    [
        `Rockfall on the Route Nationale 2`,
        `Geological`,
        `Mass movement`,
        `Rockfall`,
        1,
        `2025-03-08`,
        `Needs revision`,
        3
    ],
    [
        `Convective storm in Cap-Haitien`,
        `Hydrometeorological`,
        `Storm`,
        `Convective storm`,
        2,
        `2025-05-14`,
        `Validated`,
        5
    ],
    [
        `Aftershocks in Nippes`,
        `Geological`,
        `Earthquake`,
        `Ground shaking`,
        1,
        `2021-08-16`,
        `Published`,
        11
    ]
];
const oM = [];
const Ite = (e)=>{
    let t = 2097426837 + e * 2654435761;
    let n = (e)=>{
        t = Math.imul(t ^ t >>> 15, 2246822519) + e >>> 0;
        return t.toString(16).padStart(8, `0`);
    };
    let r = n(1) + n(2) + n(3) + n(4);
    return `${r.slice(0, 8)}-${r.slice(8, 12)}-4${r.slice(13, 16)}-${`89ab`[parseInt(r[16], 16) % 4]}${r.slice(17, 20)}-${r.slice(20, 32)}`;
};
for(let e = 0; e < 34; e++){
    let t = aM[e % aM.length];
    let n = e < aM.length ? `` : ` (${2010 + e % 14})`;
    let r = new Date(t[5]);
    if (e >= aM.length) {
        r.setUTCFullYear(2010 + e % 14);
    }
    oM.push({
        id: e + 1,
        name: t[0] + n,
        type: t[1],
        cluster: t[2],
        hazard: t[3],
        org: Fte[t[4]],
        start: r.toISOString().slice(0, 10),
        status: t[6],
        links: t[7] + (e >= aM.length ? e % 5 : 0),
        uuid: Ite(e)
    });
}
const Lte = (start)=>new Date(start).toLocaleDateString(`en-GB`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    });
function Rte({ label, value, children, width = 280 }) {
    let i = children;
    return <N_><Y className={`select-trigger`} data-active={value ? `` : undefined}><span className={`sel-value`}>{value ? `${label}: ${value}` : label}</span><Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} offset={4} placement={`bottom start`}><P_ className={`pop-card outline-none`} aria-label={`${label} filter`} style={{
        width,
        padding: 16
    }}>{({ close })=><div className={`flex flex-col gap-3`}>{typeof i === `function` ? i(close) : i}</div>}</P_></Dg></N_>;
}
function Zte1Component({ notify }) {
    let [t, setT] = _.useState(oM);
    let [r, setR] = _.useState([]);
    let [a, setA] = _.useState(``);
    let [s, setS] = _.useState(`All`);
    let [l, setL] = _.useState(`All`);
    let [d, setD] = _.useState(`All`);
    let [p, setP] = _.useState(`All`);
    let [h, setH] = _.useState(``);
    let [v, setV] = _.useState(``);
    let [b, setB] = _.useState(1);
    let [S, setS_1] = _.useState(25);
    let [w, setW] = _.useState({
        column: `start`,
        direction: `descending`
    });
    let [E, setE] = _.useState(null);
    let [O, setO] = _.useState(false);
    let A = ()=>setB(1);
    if (l !== `All`) {
        Object.keys(nM[l]);
    }
    l === `All` || d === `All` || nM[l][d];
    let j = p === `All` ? d === `All` ? l === `All` ? `` : l : d : p;
    let M = OA(t.filter((e)=>(!r.includes(`mine`) || e.org === iM) && (!r.includes(`pending`) || e.status === `Waiting for validation`) && e.name.toLowerCase().includes(a.toLowerCase()) && (s === `All` || e.status === s) && (l === `All` || e.type === l) && (d === `All` || e.cluster === d) && (p === `All` || e.hazard === p) && e.org.toLowerCase().includes(h.toLowerCase())), w, (e, t)=>{
        if (t === `start` && !e.start) {
            return `9999`;
        }
        return e[t];
    });
    let N = Math.max(1, Math.ceil(M.length / S));
    let P = Math.min(b, N);
    let F = M.slice((P - 1) * S, P * S);
    let I = [
        s !== `All` && {
            id: `status`,
            name: `Status: ${s}`
        },
        j && {
            id: `hazard`,
            name: `Hazard: ${j}`
        },
        h && {
            id: `org`,
            name: `Organization: ${h}`
        }
    ].filter(Boolean);
    let R = (e)=>{
        if (e === `status`) {
            setS(`All`);
        }
        if (e === `hazard`) {
            setL(`All`);
            setD(`All`);
            setP(`All`);
        }
        if (e === `org`) {
            setH(``);
        }
        A();
    };
    let z = ()=>{
        setA(``);
        setS(`All`);
        setL(`All`);
        setD(`All`);
        setP(`All`);
        setH(``);
        setR([]);
        A();
    };
    let B = async (t)=>{
        try {
            await navigator.clipboard.writeText(t.uuid);
        } catch  {}
        notify(`UUID ${t.uuid} copied.`);
    };
    if (O) {
        return <Nte org={iM} notify={notify} onSave={(e, t, r)=>{
            let e_start = e.start;
            let a = e_start?.prec === `day` && e_start.day ? new Date(e_start.day).toISOString().slice(0, 10) : e_start?.prec === `year` && e_start.year ? `${e_start.year}-01-01` : ``;
            let o = t === `draft` ? `Draft` : t === `submit` ? `Waiting for validation` : /publish/i.test(r) ? `Published` : `Validated`;
            setT((t)=>[
                    {
                        id: Date.now(),
                        name: e.name.trim(),
                        type: e.type,
                        cluster: e.cluster,
                        hazard: e.hazard,
                        org: iM,
                        start: a,
                        status: o,
                        links: 0,
                        uuid: e.uuid
                    },
                    ...t
                ]);
            setW({
                column: `start`,
                direction: `descending`
            });
            setB(1);
        }} onClose={()=>setO(false)}/>;
    }
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div className={`min-w-0 max-w-[640px] flex-1 basis-[320px]`}><h1 className={`t-page-title`}>{`Disaster events`}</h1><p className={`mt-1 text-fg-2`}>{M.length === t.length ? `${t.length} disaster events in Haiti.` : `Showing ${M.length} of ${t.length} disaster events in Haiti.`}</p></div><QComponent variant={`primary`} onPress={()=>setO(true)}><OA1 className={`i`} aria-hidden={`true`}/>{`Add event`}</QComponent></div><div className={`flex flex-wrap items-center gap-3 pb-3`}><UD aria-label={`Show only`} selectionMode={`multiple`} selectedKeys={r} onSelectionChange={(e)=>{
        setR(Array.from(e));
        A();
    }} className={`inline-flex gap-2`}><GD id={`mine`} className={`h-8 inline-flex items-center gap-1.5 px-3 pb-[2px] rounded-md border border-control bg-surface text-body text-fg cursor-default data-[hovered]:border-fg-2 data-[selected]:bg-inset focus-ring`}>{({ isSelected })=><>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}{`My records`}</>}</GD><GD id={`pending`} className={`h-8 inline-flex items-center gap-1.5 px-3 pb-[2px] rounded-md border border-control bg-surface text-body text-fg cursor-default data-[hovered]:border-fg-2 data-[selected]:bg-inset focus-ring`}>{({ isSelected })=><>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}{`Pending my action`}</>}</GD></UD></div><div className={`flex flex-wrap items-center gap-2 pb-3`} role={`search`}><JC1 style={{
        width: 280
    }} aria-label={`Search by event name`} value={a} onChange={(e)=>{
        setA(e);
        A();
    }}><Od className={`input w-full`} placeholder={`Search by event name`}/></JC1><EAComponent name={`Status`} label={`Status`} allLabel={`All statuses`} value={s} onChange={(e)=>{
        setS(e);
        A();
    }} options={[
        `All`,
        ...tM.map((e)=>e.id)
    ]}/><Rte label={`Hazard`} value={j} width={340}>{(e)=>{
        let t = (e)=>Object.keys(nM).find((t)=>nM[t][e]);
        let n = l === `All` ? Object.values(nM).flatMap((e)=>Object.keys(e)) : Object.keys(nM[l]);
        let r = rM.filter((e)=>e.hazard !== `All` && (l === `All` || e.type === l) && (d === `All` || e.cluster === d) && e.name.toLowerCase().includes(v.toLowerCase())).slice(0, 8);
        return <div className={`flex flex-col gap-3`}><div className={`flex flex-col gap-1`}><span className={`t-label text-fg-2`} aria-hidden={`true`}>{`Hazard type`}</span><EAComponent label={`Hazard type`} allLabel={`All types`} value={l} options={[
            `All`,
            ...Object.keys(nM)
        ]} onChange={(e)=>{
            setL(e);
            setD(`All`);
            setP(`All`);
            A();
        }}/></div><div className={`flex flex-col gap-1`}><span className={`t-label text-fg-2`} aria-hidden={`true`}>{`Hazard cluster`}</span><EAComponent label={`Hazard cluster`} allLabel={`All clusters`} value={d} options={[
            `All`,
            ...n
        ]} onChange={(e)=>{
            if (e !== `All` && l === `All`) {
                setL(t(e));
            }
            setD(e);
            setP(`All`);
            A();
        }}/></div><div className={`flex flex-col gap-1`}><span className={`t-label text-fg-2`} aria-hidden={`true`}>{`Specific hazard`}</span><JC1 aria-label={`Search specific hazard`} value={v} onChange={setV}><Od className={`input w-full`} placeholder={`Search, e.g. flash flood`}/></JC1></div>{v && <Om aria-label={`Matching hazards`} className={`menu-list`} items={r} renderEmptyState={()=><span className={`text-fg-2 p-2`}>{`No hazard matches.`}</span>} onAction={(t)=>{
            let n = rM.find((e)=>e.id === t);
            setL(n.type);
            setD(n.cluster);
            setP(n.hazard);
            setV(``);
            A();
            e();
        }}>{(e)=><Mm id={e.id} textValue={e.name} className={`menu-item`}><span className={`flex flex-col`}><span>{e.name}</span><span className={`text-fg-2 text-xs`}>{e.type}{` > `}{e.cluster}</span></span></Mm>}</Om>}{l !== `All` && <QComponent variant={`ghost`} onPress={()=>{
            setL(`All`);
            setD(`All`);
            setP(`All`);
            setV(``);
            A();
            e();
        }}>{`Clear hazard`}</QComponent>}</div>;
    }}</Rte><JC1 style={{
        width: 200
    }} aria-label={`Search recording organization`} value={h} onChange={(e)=>{
        setH(e);
        A();
    }}><Od className={`input w-full`} placeholder={`Search organization`}/></JC1></div>{I.length > 0 && <div className={`flex flex-wrap items-center gap-2 pb-3`} role={`group`} aria-label={`Active filters`}><ZA1Component label={`Active filters`} items={I} onRemove={(e)=>e.forEach(R)}/><QComponent variant={`ghost`} onPress={z}>{`Clear all`}</QComponent></div>}<div className={`h-1`}/><section className={`card overflow-hidden`} aria-label={`Disaster events`}><div className={`overflow-x-auto`}><VT1 aria-label={`Disaster events`} className={`dtable dtable-static dtable-quiet`} sortDescriptor={w} onSortChange={(e)=>{
        setW(e);
        A();
    }}><TT><DAComponent id={`status`} style={{
        width: 200
    }}>{`Status`}</DAComponent><DAComponent id={`name`} isRowHeader>{`Disaster event name`}</DAComponent><DAComponent id={`org`} style={{
        width: 220
    }}>{`Recording organization`}</DAComponent><KT1 className={`t-th`} style={{
        width: 150
    }}>{`UUID`}</KT1><DAComponent id={`start`} style={{
        width: 190
    }}>{`Event start date`}</DAComponent><DAComponent id={`links`} style={{
        width: 170
    }}>{`Linked records`}</DAComponent><KT1 className={`t-th`}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={F} renderEmptyState={()=><div className={`flex flex-col items-start gap-3 p-6 text-fg-2`}><span>{`No disaster events match these filters.`}</span><QComponent variant={`secondary`} onPress={z}>{`Clear all filters`}</QComponent></div>}>{(t)=><PT id={t.id}><IT><XA1Component tone={Pte[t.status]}>{t.status}</XA1Component></IT><IT><QComponent variant={`link`} className={`-ml-2`} onPress={()=>notify(`The event details open here.`)}><span className={`block truncate`} style={{
            maxWidth: 320
        }} title={t.name}>{t.name}</span></QComponent></IT><IT><span className={`block truncate`} style={{
            maxWidth: 200
        }}>{t.org}</span></IT><IT><span className={`inline-flex items-center gap-1`}><span className={`tnum`} style={{
            fontFamily: `var(--font-mono, monospace)`
        }}>{t.uuid.slice(0, 5)}</span><WAComponent text={`Copy UUID`}><Y className={`icon-btn`} aria-label={`Copy UUID of ${t.name}`} onPress={()=>B(t)}><Rk className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT><IT className={`tnum`}>{t.start ? Lte(t.start) : <span className={`text-fg-2`}>{`Not given`}</span>}</IT><IT className={`tnum`}>{t.links === 0 ? <span className={`inline-block pl-2.5`}>{`0`}</span> : <QComponent variant={`link`} className={`-ml-2 min-w-8 justify-start pointer-coarse:min-w-11 pointer-coarse:min-h-11`} onPress={()=>notify(`The ${t.links} records linked to this event open here.`)}>{t.links}</QComponent>}</IT><IT className={`num`}><span className={`inline-flex gap-1`}><WAComponent text={`View event`}><Y className={`icon-btn`} aria-label={`View ${t.name}`} onPress={()=>notify(`The event details open here.`)}><Wk className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Edit event`}><Y className={`icon-btn`} aria-label={`Edit ${t.name}`} onPress={()=>notify(`The edit form opens here.`)}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete event`}><Y className={`icon-btn ml-2`} aria-label={`Delete ${t.name}`} onPress={()=>setE(t)}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT></PT>}</JT1></VT1></div>{M.length > 0 && <AAComponent total={M.length} page={P} pageSize={S} onPage={setB} onPageSize={(e)=>{
        setS_1(e);
        A();
    }} noun={`events`}/>}</section><div className={`h-16`}/><OS className={`scrim`} isOpen={!!E} onOpenChange={(e)=>{
        if (!e) {
            setE(null);
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Delete disaster event`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}><strong>{E?.name}</strong>{` will be deleted. This cannot be undone.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            setT((e)=>e.filter((e)=>e.id !== E.id));
            notify(`${E.name} was deleted.`);
            close();
        }}>{`Delete event`}</QComponent></div></>}</P_></ES></OS></>;
}
