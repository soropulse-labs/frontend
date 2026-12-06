import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {BrowserRouter,NavLink,matchPath,useNavigate,useLocation} from 'react-router-dom'; import {Activity,AlertTriangle,ArrowRight,Box,CheckCircle2,ChevronRight,Clock3,Copy,ExternalLink,GitBranch,LayoutDashboard,Menu, Moon,Play,Radio,RefreshCw,Search,Server,Settings,ShieldCheck,Sun,Webhook,X} from 'lucide-react'; import './styles.css';
import { PublicTraces } from './PublicTraces';
const events=[{id:'evt_01J8QX7M9P',type:'ticket_reserved.v1',contract:'CABC…7D2F',tx:'a4f98b…ce21',ledger:'58,291,044',time:'2 min ago',status:'delivered',reservation:'res_01J8QX7N2K'},{id:'evt_01J8QW1T4A',type:'ticket_reserved.v1',contract:'CABC…7D2F',tx:'7b2a19…a911',ledger:'58,290,901',time:'18 min ago',status:'processing',reservation:'res_01J8QW2F8C'},{id:'evt_01J8QJ8D0E',type:'ticket_reserved.v1',contract:'CABC…7D2F',tx:'9f3d10…be45',ledger:'58,289,221',time:'1 hr ago',status:'failed',reservation:'res_01J8QJ9A21'}];
function App() {
  const nav = useNavigate();
  const { pathname: path } = useLocation();
  const [demo] = useState(true);
  const [dark, setDark] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const traceDetail = matchPath('/traces/:transactionHash', path);
  const isTraces = Boolean(traceDetail || matchPath('/traces', path));
  const page = isTraces ? 'Public testnet traces' : path === '/' ? 'Overview' : path.slice(1).replaceAll('-', ' ');
  const navigation = [
    ['overview', 'Overview', LayoutDashboard],
    ['events', 'Events', Activity],
    ['deliveries', 'Deliveries', RefreshCw],
    ['endpoints', 'Endpoints', Webhook],
    ['subscriptions', 'Subscriptions', Radio],
    ['consumers', 'Consumers', Server],
    ['recovery', 'Recovery', ShieldCheck],
    ['incidents', 'Coverage incidents', AlertTriangle],
  ] as const;

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <aside className={sidebar ? 'sidebar open' : 'sidebar'} id="app-sidebar">
        <div className="brand"><span className="mark"><Radio size={18}/></span><b>Soro<span>Pulse</span></b></div>
        <div className="workspace">
          <small>WORKSPACE</small>
          <strong>Stellar Labs <ChevronRight size={14}/></strong>
          <label><span className="dot"/> Testnet</label>
        </div>
        <nav aria-label="App navigation">
          {navigation.map(([key, label, Icon]) => (
            <button
              className={path.includes(key) || (key === 'overview' && path === '/') ? 'active' : ''}
              onClick={() => {
                nav(key === 'overview' ? '/' : '/' + key);
                setSidebar(false);
              }}
              key={key}
            >
              <Icon size={17}/><span>{label}</span>{key === 'incidents' && <em>2</em>}
            </button>
          ))}
          <NavLink to="/traces" onClick={() => setSidebar(false)}>
            <GitBranch size={17} aria-hidden="true"/>Public testnet traces
          </NavLink>
        </nav>
        <div className="nav-bottom">
          <button onClick={() => nav('/settings')}><Settings size={17}/>Settings</button>
          <button onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17}/> : <Moon size={17}/>} {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>
      <main>
        <header>
          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            aria-expanded={sidebar}
            aria-controls="app-sidebar"
            onClick={() => setSidebar(!sidebar)}
          >
            <Menu aria-hidden="true"/>
          </button>
          <div className="crumb">SoroPulse <ChevronRight size={14}/><b>{page}</b></div>
          <div className="header-actions">
            <button className="icon"><Search size={18}/></button>
            {!isTraces && <span className="demo-toggle"><span className="dot"/> Demo — sample data</span>}
            <button className="avatar">SL</button>
          </div>
        </header>
        {isTraces ? <PublicTraces transactionHash={traceDetail?.params.transactionHash}/>
          : path === '/' ? <Overview nav={nav} demo={demo}/>
          : path === '/events' ? <Events nav={nav}/>
          : path === '/recovery' ? <Recovery/>
          : <Placeholder title={page}/>}
      </main>
    </div>
  );
}
function Overview({nav,demo}:{nav:any,demo:boolean}){return <div className="content"><section className="welcome"><div><div className="eyebrow">TESTNET / STELLAR LABS</div><h1>Know what happened after your <span>Stellar transaction.</span></h1><p>Trace events from capture to application processing. Investigate failures and recover deliveries with control.</p><div className="actions"><button className="primary" onClick={()=>nav('/events')}>Explore events <ArrowRight size={16}/></button><button className="secondary" onClick={()=>nav('/recovery')}><Play size={16}/> Open recovery lab</button></div></div><div className="signal-card"><div className="signal-head"><span><Radio size={14}/> LIVE TRACE</span><span className="live"><i/> Sample</span></div><div className="signal-line"><div className="node done"><CheckCircle2/></div><div className="line done"/><div className="node done"><CheckCircle2/></div><div className="line warn"/><div className="node warn"><Clock3/></div></div><div className="signal-labels"><span>Captured</span><span>Delivered</span><span>Processing</span></div><code>evt_01J8QX7M9P</code><small>ticket_reserved.v1 · 2 min ago</small></div></section><div className="stats"><Stat icon={Activity} label="Events captured" value="1,284" note="Last 24 hours"/><Stat icon={RefreshCw} label="Deliveries pending" value="7" note="Across 2 endpoints" tone="amber"/><Stat icon={AlertTriangle} label="Coverage incidents" value="2" note="Needs attention" tone="red"/><Stat icon={Webhook} label="Active endpoints" value="3" note="All verified" tone="green"/></div><div className="grid-two"><section className="panel"><div className="panel-title"><div><h2>Recent events</h2><p>Latest captured contract events</p></div><button className="link" onClick={()=>nav('/events')}>View all <ArrowRight size={14}/></button></div><div className="event-list">{events.map(e=><EventRow e={e} nav={nav} key={e.id}/>)}</div></section><section className="panel incident"><div className="panel-title"><div><h2>Attention needed</h2><p>Open coverage and delivery issues</p></div><AlertTriangle className="red" size={18}/></div><div className="incident-item"><span className="incident-icon red-bg"><AlertTriangle size={16}/></span><div><b>Delivery attempts exhausted</b><p>evt_01J8QJ8D0E · payments-api</p><small>Detected 42 min ago</small></div><ChevronRight size={16}/></div><div className="incident-item"><span className="incident-icon amber-bg"><Clock3 size={16}/></span><div><b>Checkpoint is stale</b><p>contract CABC…7D2F</p><small>Last seen 3 hours ago</small></div><ChevronRight size={16}/></div><button className="secondary full" onClick={()=>nav('/incidents')}>Review incidents</button></section></div></div>}
function Stat({icon:Icon,label,value,note,tone}:{icon:any,label:string,value:string,note:string,tone?:string}){return <div className="stat"><span className={'stat-icon '+(tone||'')}><Icon size={17}/></span><div><small>{label}</small><strong>{value}</strong><p>{note}</p></div></div>}; function EventRow({e,nav}:{e:any,nav:any}){return <button className="event-row" onClick={()=>nav('/events')}><span className={'status '+e.status}>{e.status==='delivered'?<CheckCircle2 size={15}/>:e.status==='failed'?<X size={15}/>:<Clock3 size={15}/>}</span><span className="event-main"><b>{e.type}</b><code>{e.id}</code></span><span className="event-meta"><span>{e.ledger}</span><small>{e.time}</small></span><ChevronRight size={16}/></button>}
function Events({nav}:{nav:any}){const [query,setQuery]=useState(''); return <div className="content"><div className="page-head"><div><div className="eyebrow">EVENT EXPLORER</div><h1>Events</h1><p>Inspect captured events and follow each one through delivery.</p></div><button className="primary" onClick={()=>nav('/recovery')}><ShieldCheck size={16}/> Recovery lab</button></div><div className="toolbar"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search event ID or transaction hash"/></div><button className="filter">All statuses <ChevronRight size={15}/></button><button className="filter">Last 24 hours <ChevronRight size={15}/></button></div><div className="panel table-panel"><div className="table-head"><span>Event</span><span>Contract / ledger</span><span>Captured</span><span>Status</span><span/></div>{events.filter(e=>!query||e.id.includes(query)||e.tx.includes(query)).map(e=><button className="table-row" key={e.id} onClick={()=>nav('/events/'+e.id)}><span><b>{e.type}</b><code>{e.id}</code></span><span><code>{e.contract}</code><small>Ledger {e.ledger}</small></span><span>{e.time}</span><span><i className={'status-dot '+e.status}/>{e.status}</span><ChevronRight size={16}/></button>)}<div className="pagination"><span>Showing 3 of 1,284 events</span><button>Previous</button><button>Next</button></div></div></div>}
function Recovery(){return <div className="content"><div className="page-head"><div><div className="eyebrow">CONTROLLED RECOVERY</div><h1>Recovery lab</h1><p>Preview a server-approved replay before anything is sent.</p></div><span className="unavailable"><Clock3 size={15}/> Execution unavailable</span></div><div className="recovery-grid"><section className="panel steps"><div className="step active"><span>1</span><div><b>Select deliveries</b><p>Choose failed or pending deliveries to inspect.</p></div></div><div className="step"><span>2</span><div><b>Preview plan</b><p>Review the server-generated selection and expiry.</p></div></div><div className="step"><span>3</span><div><b>Execute replay</b><p>Send only after backend readiness is verified.</p></div></div></section><section className="panel recovery-card"><div className="notice"><AlertTriangle size={18}/><div><b>Replay execution is not enabled</b><p>The backend has not yet verified live replay execution. Preview workflows will become available when the server exposes a tested replay plan endpoint.</p></div></div><h2>Eligible deliveries</h2>{events.filter(e=>e.status==='failed').map(e=><label className="check-row" key={e.id}><input type="checkbox"/><span><b>{e.id}</b><small>{e.type} · attempts exhausted</small></span><code>{e.contract}</code></label>)}<button className="primary disabled" disabled>Request preview</button></section></div></div>}
function Placeholder({title}:{title:string}){return <div className="content"><div className="page-head"><div><div className="eyebrow">SOROPULSE</div><h1>{title}</h1><p>This workspace is ready for the backend capability to be connected.</p></div></div><div className="empty panel"><Box size={30}/><h2>Nothing configured yet</h2><p>Connect a Testnet project and environment to start inspecting event delivery.</p><button className="secondary">Read integration guide <ExternalLink size={15}/></button></div></div>}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>);
