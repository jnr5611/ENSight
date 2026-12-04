import { useEffect, useMemo, useState } from 'react';
import {
  Activity, Archive, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3,
  BookOpen, Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3,
  Command, Computer, FilePlus2, Flame, Headphones, Laptop, LifeBuoy, Lightbulb,
  ListFilter, LockKeyhole, LogOut, Mail, Menu, MessageCircle, Monitor, MoreHorizontal,
  Pencil, Plus, Printer, Search, Send, Shield, ShieldAlert, Sparkles, Wifi, X,
} from 'lucide-react';
import './styles.css';

const categories = [
  { name: 'Microsoft 365', icon: Mail, color: 'violet', count: 0 },
  { name: 'Hardware', icon: Laptop, color: 'blue', count: 0 },
  { name: 'Account access', icon: LockKeyhole, color: 'orange', count: 0 },
  { name: 'Connectivity', icon: Wifi, color: 'cyan', count: 0 },
  { name: 'Printing', icon: Printer, color: 'pink', count: 0 },
  { name: 'Software', icon: Computer, color: 'green', count: 0 },
  { name: 'Security', icon: Shield, color: 'red', count: 0 },
];

const initialArticles = [
  { id: 1, title: 'Outlook isn’t syncing? Start here', category: 'Microsoft 365', topic: 'Outlook', time: '4 min', views: 1248, updated: '2 days ago', summary: 'Get your inbox moving again with a few quick checks.', steps: ['Check that you’re connected to the internet and Outlook isn’t in Work Offline mode. In Outlook, open the Send / Receive tab and make sure Work Offline is not selected.', 'Refresh your mailbox. Select Send / Receive All Folders, or close Outlook and reopen it.', 'Check your mailbox storage and the Outbox. A large attachment waiting to send can pause synchronisation.', 'If you’re using classic Outlook, create a fresh sync by right-clicking the affected folder and choosing Properties → Clear Offline Items, then Send / Receive.', 'Still stuck? Restart your device and contact the IT Service Desk with the time the issue started.'] },
  { id: 2, title: 'Connect to the ENS Wi-Fi network', category: 'Connectivity', topic: 'Wi-Fi', time: '3 min', views: 986, updated: '1 week ago', summary: 'Join the secure staff network on your laptop or phone.', steps: ['Open Wi-Fi settings and select ENS-Staff from the available networks.', 'Sign in using your ENS account when prompted. If asked, accept the organisation certificate.', 'Wait for the connected status, then open a browser and test a familiar website.', 'If the sign-in window doesn’t appear, forget the ENS-Staff network and try connecting again.'] },
  { id: 3, title: 'Reset your password securely', category: 'Account access', topic: 'Password', time: '5 min', views: 852, updated: '3 days ago', summary: 'Reset your ENS password and get back into your account.', steps: ['Open the organisation password reset page from the ENS intranet.', 'Verify your identity with your registered authentication method.', 'Choose a new, unique password that meets the on-screen requirements.', 'Update the password on devices or apps that saved the old one. Never share your password with anyone.'] },
  { id: 4, title: 'Set up Microsoft Teams audio and video', category: 'Microsoft 365', topic: 'Teams', time: '3 min', views: 763, updated: '5 days ago', summary: 'Choose the right camera, microphone and speaker before your call.', steps: ['In Teams, select Settings and more (…) → Settings → Devices.', 'Choose your preferred speaker, microphone and camera from the device menus.', 'Select Make a test call to check your audio before joining a meeting.', 'If your device isn’t listed, reconnect it and check that other apps are not using it.'] },
  { id: 5, title: 'Get your second screen working', category: 'Hardware', topic: 'Monitor', time: '4 min', views: 621, updated: '2 weeks ago', summary: 'Troubleshoot a monitor that isn’t detected or showing a picture.', steps: ['Check that the monitor is switched on and its power cable is firmly connected.', 'Reconnect the video cable at both ends. Make sure the monitor input matches the cable you’re using.', 'On Windows, press Windows + P and choose Extend or Duplicate.', 'Open Settings → System → Display and select Detect if the screen is still missing.', 'Try another cable or port if one is available.'] },
  { id: 6, title: 'Set up a printer on your computer', category: 'Printing', topic: 'Printer setup', time: '4 min', views: 548, updated: '1 week ago', summary: 'Add a shared office printer and print a test page.', steps: ['Open Settings → Bluetooth & devices → Printers & scanners.', 'Choose Add device and select the printer for your office or department.', 'If it does not appear, choose Add manually and use the printer name supplied by your local IT team.', 'Print a test page and confirm that the correct printer is selected by default.'] },
  { id: 7, title: 'Install approved software from Company Portal', category: 'Software', topic: 'Installation', time: '3 min', views: 431, updated: '4 days ago', summary: 'Find and install organisation-approved applications.', steps: ['Open Company Portal from the Start menu.', 'Sign in with your ENS account if asked.', 'Browse or search for the application you need and open its details.', 'Select Install and keep the device connected until installation is complete.', 'If an app is missing from the catalogue, submit a request for assistance.'] },
  { id: 8, title: 'Spot and report a suspicious email', category: 'Security', topic: 'Phishing', time: '3 min', views: 390, updated: 'Yesterday', summary: 'Recognise common phishing signs and report a message safely.', steps: ['Be cautious of unexpected urgency, unusual links, attachments, or requests for credentials or payment.', 'Do not click links, open attachments, or reply if something feels suspicious.', 'Use the Report Message or Report Phishing option in Outlook, if available.', 'If you already clicked or shared information, contact the IT Service Desk immediately.'] },
  { id: 9, title: 'Teams meetings: fix camera or microphone issues', category: 'Microsoft 365', topic: 'Teams', time: '4 min', views: 338, updated: '1 week ago', summary: 'A quick checklist for common meeting device problems.', steps: ['Check that your camera shutter is open and your headset is connected.', 'In Teams, open Settings → Devices and confirm your selected camera and microphone.', 'Check that your browser or operating system has granted Teams permission to use your devices.', 'Leave and rejoin the meeting. If the issue continues, restart Teams.'] },
  { id: 10, title: 'Connect to the ENS VPN when working remotely', category: 'Connectivity', topic: 'VPN', time: '5 min', views: 302, updated: '2 weeks ago', summary: 'Securely access ENS resources away from campus.', steps: ['Connect to an available internet network first.', 'Open the approved VPN client installed on your device.', 'Select the ENS profile and sign in with your organisation account.', 'Complete your MFA prompt and wait for the connected confirmation.', 'If connection fails, note the error message and submit a support request.'] },
  { id: 11, title: 'Approve an MFA sign-in request', category: 'Account access', topic: 'MFA', time: '2 min', views: 274, updated: '6 days ago', summary: 'Complete a sign-in verification and keep your account safe.', steps: ['Open the authenticator app registered to your ENS account.', 'Check that the sign-in request matches an action you just started.', 'Approve only requests you recognise. Deny unexpected prompts and report repeated requests.', 'If you changed phones, submit a request to have your MFA method reset.'] },
  { id: 12, title: 'Clear a stuck print queue', category: 'Printing', topic: 'Print queue', time: '3 min', views: 221, updated: '3 weeks ago', summary: 'Remove a stalled job and get your documents printing again.', steps: ['Open Settings → Bluetooth & devices → Printers & scanners and select your printer.', 'Choose Open print queue and cancel any job showing an error.', 'Switch the printer off for 10 seconds, then switch it back on.', 'Try printing a single-page test document. If it still fails, record the error shown.'] },
];

const readArticles = () => {
  try { const saved = localStorage.getItem('enshub_articles'); return saved ? JSON.parse(saved) : initialArticles; }
  catch { return initialArticles; }
};
const readUsage = () => {
  try { return JSON.parse(localStorage.getItem('enshub_usage') || '{}'); } catch { return {}; }
};
const iconFor = (category) => categories.find((c) => c.name === category)?.icon || BookOpen;
const initials = (text) => text.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

function App() {
  const [articles, setArticles] = useState(readArticles);
  const [usage, setUsage] = useState(readUsage);
  const [page, setPage] = useState('Home');
  const [filter, setFilter] = useState('All articles');
  const [query, setQuery] = useState('');
  const [currentArticle, setCurrentArticle] = useState(null);
  const [modal, setModal] = useState('');
  const [editing, setEditing] = useState(null);
  const [assistantText, setAssistantText] = useState('');
  const [chat, setChat] = useState([]);
  const [requests, setRequests] = useState([]);
  const [toast, setToast] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => localStorage.setItem('enshub_articles', JSON.stringify(articles)), [articles]);
  useEffect(() => localStorage.setItem('enshub_usage', JSON.stringify(usage)), [usage]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2800); return () => clearTimeout(t); } }, [toast]);

  const activeArticles = articles.filter((a) => !a.archived);
  const popular = [...activeArticles].sort((a, b) => (usage[b.id] || b.views) - (usage[a.id] || a.views)).slice(0, 4);
  const filtered = useMemo(() => activeArticles.filter((a) => {
    const matchesCategory = filter === 'All articles' || a.category === filter;
    const haystack = `${a.title} ${a.summary} ${a.category} ${a.topic} ${a.steps.join(' ')}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [activeArticles, filter, query]);
  const counts = categories.map((c) => ({ ...c, count: activeArticles.filter((a) => a.category === c.name).length }));

  function openArticle(article) {
    setCurrentArticle(article);
    setCompletedSteps([]);
    setUsage((prev) => ({ ...prev, [article.id]: (prev[article.id] || article.views || 0) + 1 }));
  }
  function navTo(item) {
    setPage(item);
    setCurrentArticle(null);
    setMobileOpen(false);
    if (item === 'Articles') setFilter('All articles');
    if (item === 'Assistant') setChat([]);
  }
  function askAssistant(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const norm = trimmed.toLowerCase();
    const found = activeArticles.map((a) => ({ ...a, score: [a.title, a.summary, a.category, a.topic, ...a.steps].join(' ').toLowerCase().split(/\W+/).filter((word) => word.length > 3 && norm.includes(word)).length }))
      .filter((a) => a.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    setChat((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'assistant', text: found.length ? 'I found a few guides that may help. Start with the closest match, and follow the steps at your own pace.' : 'I couldn’t find a close match in this demo library. Try a different description, or ask the IT team for help.', articles: found }]);
    setAssistantText('');
  }
  function saveArticle(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data = { title: form.get('title').trim(), category: form.get('category'), topic: form.get('topic').trim(), time: form.get('time').trim() || '3 min', summary: form.get('summary').trim(), steps: form.get('steps').split('\n').map((s) => s.trim()).filter(Boolean), updated: 'Just now', views: editing?.views || 0 };
    if (!data.title || !data.summary || !data.steps.length) return;
    if (editing) setArticles((prev) => prev.map((a) => a.id === editing.id ? { ...a, ...data } : a));
    else setArticles((prev) => [{ ...data, id: Date.now() }, ...prev]);
    setModal(''); setEditing(null); setToast(editing ? 'Article updated' : 'Article published');
  }
  function archiveArticle(article) {
    setArticles((prev) => prev.map((a) => a.id === article.id ? { ...a, archived: !a.archived } : a));
    setToast(article.archived ? 'Article restored' : 'Article archived');
  }
  const navGroups = [
    { label: 'WORKSPACE', items: [{ label: 'Home', icon: Command }, { label: 'Articles', icon: BookOpen }, { label: 'Assistant', icon: Sparkles }, { label: 'My requests', icon: Headphones }] },
    { label: 'MANAGE', items: [{ label: 'Admin console', icon: BarChart3 }] },
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">ens<span>.</span></div><div className="brand-text"><strong>ENSIGHT</strong><small>IT KNOWLEDGE HUB · ENS</small></div><button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18}/></button></div>
      <div className="workspace-pill"><span className="status-dot"/> ENS SERVICE DESK <ChevronDown size={13}/></div>
      <nav className="nav-list">{navGroups.map((group) => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${page === label && !currentArticle ? 'active' : ''}`} onClick={() => navTo(label)}><Icon size={17}/><span>{label}</span>{label === 'My requests' && <span className="nav-count">2</span>}</button>)}</div>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><LifeBuoy size={17}/></div><strong>Need a human?</strong><p>Our IT team is ready to help.</p><button onClick={() => setModal('request')}>Contact IT <ArrowRight size={14}/></button></div><div className="profile-row"><div className="avatar">JM</div><div className="profile-copy"><b>Junior Malinga</b><span>ENS Employee</span></div><button className="icon-button" aria-label="Profile options"><MoreHorizontal size={18}/></button></div></div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20}/></button><div className="breadcrumb">ENS <ChevronRight size={13}/> <span>{currentArticle ? 'Article' : page}</span></div></div><div className="topbar-actions"><div className="global-search"><Search size={16}/><input placeholder="Search anything…" value={query} onChange={(e) => { setQuery(e.target.value); if (e.target.value && page === 'Home') navTo('Articles'); }} /><kbd>⌘ K</kbd></div><div className="top-divider"/><button className="icon-button notification" aria-label="Notifications"><Activity size={17}/><i/></button><div className="avatar avatar-small">JM</div></div></header>
      <div className="content-wrap">
        {currentArticle ? <ArticlePage article={currentArticle} onBack={() => setCurrentArticle(null)} onRequest={() => setModal('request')} completed={completedSteps} setCompleted={setCompletedSteps} /> : page === 'Home' ? <HomePage articles={activeArticles} popular={popular} counts={counts} onNavigate={navTo} onCategory={(c) => { setFilter(c); setPage('Articles'); }} onOpen={openArticle} query={query} setQuery={setQuery} />
          : page === 'Articles' ? <ArticlesPage articles={filtered} filter={filter} setFilter={setFilter} counts={counts} query={query} setQuery={setQuery} onOpen={openArticle} />
          : page === 'Assistant' ? <AssistantPage chat={chat} value={assistantText} setValue={setAssistantText} onAsk={askAssistant} onOpen={openArticle} />
          : page === 'My requests' ? <RequestsPage requests={requests} onNew={() => setModal('request')} />
          : <AdminPage articles={articles} usage={usage} onCreate={() => { setEditing(null); setModal('article'); }} onEdit={(a) => { setEditing(a); setModal('article'); }} onArchive={archiveArticle} />}
      </div>
      <footer className="footer"><span>ENSIGHT · IT KNOWLEDGE HUB</span><span>Independent demonstration · Fictional help content</span><span>Built for people, by IT <span className="footer-heart">✳</span></span></footer>
    </main>

    {modal === 'request' && <RequestModal onClose={() => setModal('')} onSubmit={(details) => { setRequests((prev) => [{ id: `ENS-DEMO-${Date.now().toString().slice(-5)}`, title: 'New support request', status: 'Submitted', tone: 'amber', date: 'Just now', category: details.category }, ...prev]); setCurrentArticle(null); setPage('My requests'); setModal(''); setToast('Request submitted in this demo'); }} />}
    {modal === 'article' && <ArticleModal article={editing} onClose={() => { setModal(''); setEditing(null); }} onSubmit={saveArticle} />}
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}

function HomePage({ articles, popular, counts, onNavigate, onCategory, onOpen, query, setQuery }) {
  return <>
    <div className="welcome-line"><div className="eyebrow"><span className="eyebrow-dot"/> IT SERVICE DELIVERY <span className="eyebrow-slash">/</span> STELLENBOSCH</div><div className="updated"><span className="online-dot"/> ALL SYSTEMS OPERATIONAL</div></div>
    <section className="hero-section"><div className="hero-copy"><div className="hero-kicker">YOUR IT, MADE EASIER <span>✳</span></div><h1>Make IT work<br/>for <em>you.</em></h1><p>Answers to the everyday tech questions — so you can get back to what matters.</p><div className="hero-search"><Search size={19}/><input value={query} onChange={(e) => { setQuery(e.target.value); if (e.target.value) onNavigate('Articles'); }} placeholder="What can we help you solve?"/><button onClick={() => onNavigate('Articles')} aria-label="Search"><ArrowRight size={18}/></button></div><div className="search-hint"><span>TRY</span><button onClick={() => { setQuery('Outlook'); onNavigate('Articles'); }}>Outlook not syncing</button><i/> <button onClick={() => { setQuery('VPN'); onNavigate('Articles'); }}>VPN setup</button><i/> <button onClick={() => { setQuery('password'); onNavigate('Articles'); }}>Reset password</button></div></div><div className="hero-aside"><div className="assistant-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="spark spark-a">✳</div><div className="spark spark-b">✳</div><div className="assistant-orb"><Sparkles size={26}/></div><div className="art-chip chip-top"><span className="chip-dot"/> Ready when you are</div><div className="art-chip chip-bottom"><MessageCircle size={15}/> “Outlook isn’t syncing”</div></div><div className="assistant-promo"><div><span className="promo-label">MEET YOUR</span><h3>Troubleshooting<br/>assistant<span>.</span></h3></div><button onClick={() => onNavigate('Assistant')} aria-label="Open troubleshooting assistant"><ArrowUpRight size={19}/></button></div></div></section>
    <div className="quick-stats"><div><span className="stat-icon"><BookOpen size={16}/></span><b>{articles.length}</b><span>helpful guides</span></div><div><span className="stat-icon stat-yellow"><Activity size={16}/></span><b>Always</b><span>here when you need us</span></div><div><span className="stat-icon stat-lilac"><Headphones size={16}/></span><b>Real people</b><span>when you need a hand</span></div><div className="stat-cta"><span>Need something else?</span><button onClick={() => onNavigate('My requests')}>Raise a request <ArrowRight size={14}/></button></div></div>
    <div className="section-heading"><div><div className="eyebrow">FIND YOUR WAY</div><h2>Browse by category</h2></div><button className="text-link" onClick={() => onNavigate('Articles')}>All articles <ArrowRight size={15}/></button></div>
    <div className="category-grid">{counts.map(({ name, icon: Icon, color, count }) => <button className="category-card" key={name} onClick={() => onCategory(name)}><span className={`category-icon ${color}`}><Icon size={18}/></span><span className="category-title">{name}</span><span className="category-count">{count} guides <ArrowUpRight size={13}/></span></button>)}</div>
    <div className="section-heading popular-heading"><div><div className="eyebrow"><Flame size={13}/> MOST LOVED</div><h2>Popular right now</h2></div><button className="text-link" onClick={() => onNavigate('Articles')}>Explore all <ArrowRight size={15}/></button></div>
    <div className="popular-grid">{popular.slice(0, 3).map((article, i) => <ArticleCard key={article.id} article={article} rank={i + 1} onClick={() => onOpen(article)}/>)}</div>
    <div className="tip-strip"><div className="tip-icon"><Lightbulb size={19}/></div><div><b>A little tip goes a long way.</b><span>Tell us if a guide helped — your feedback makes the next person’s day easier.</span></div><button onClick={() => onNavigate('Articles')}>Explore the hub <ArrowRight size={15}/></button></div>
  </>;
}

function ArticleCard({ article, rank, onClick }) {
  const Icon = iconFor(article.category);
  return <button className="article-card" onClick={onClick}><div className="article-card-top"><span className={`category-icon mini ${categories.find((c) => c.name === article.category)?.color || 'blue'}`}><Icon size={15}/></span><span className="article-category">{article.category}</span>{rank && <span className="article-rank">0{rank}</span>}</div><h3>{article.title}</h3><p>{article.summary}</p><div className="article-card-foot"><span><Clock3 size={13}/> {article.time}</span><span>{(article.views || 0).toLocaleString()} reads <ArrowRight size={14}/></span></div></button>;
}

function ArticlesPage({ articles, filter, setFilter, counts, query, setQuery, onOpen }) {
  return <div className="page-view"><div className="page-intro"><div className="eyebrow">THE KNOWLEDGE LIBRARY</div><h1>Find your <em>answer.</em></h1><p>Practical guides for the tech you use every day.</p></div><div className="library-toolbar"><div className="library-search"><Search size={17}/><input placeholder="Search guides, topics or keywords" value={query} onChange={(e) => setQuery(e.target.value)}/>{query && <button className="clear-search" onClick={() => setQuery('')}><X size={15}/></button>}</div><span className="result-count">{articles.length} {articles.length === 1 ? 'guide' : 'guides'}</span></div><div className="filter-row"><button className={`filter-chip ${filter === 'All articles' ? 'selected' : ''}`} onClick={() => setFilter('All articles')}>All articles <span>{counts.reduce((n, c) => n + c.count, 0)}</span></button>{counts.map((c) => <button key={c.name} className={`filter-chip ${filter === c.name ? 'selected' : ''}`} onClick={() => setFilter(c.name)}>{c.name}</button>)}</div>{articles.length ? <div className="library-grid">{articles.map((a) => <ArticleCard key={a.id} article={a} onClick={() => onOpen(a)}/>)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={24}/></div><h3>No guides found</h3><p>Try another keyword or choose a different category.</p><button className="button-secondary" onClick={() => { setQuery(''); setFilter('All articles'); }}>Clear filters</button></div>}</div>;
}

function ArticlePage({ article, onBack, onRequest, completed, setCompleted }) {
  const Icon = iconFor(article.category);
  const completion = Math.round(completed.length / article.steps.length * 100);
  return <div className="article-page"><button className="back-link" onClick={onBack}><ArrowLeft size={15}/> Back to articles</button><div className="article-layout"><article className="article-main"><div className="article-meta"><span className={`category-icon mini ${categories.find((c) => c.name === article.category)?.color || 'blue'}`}><Icon size={15}/></span><span>{article.category}</span><i/> <span>{article.time} read</span></div><h1>{article.title}</h1><p className="article-lede">{article.summary}</p><div className="article-byline"><div className="byline-avatar">IT</div><span>ENS IT Service Delivery</span><i/> <span>Updated {article.updated || 'recently'}</span></div><div className="steps-heading"><div><span className="eyebrow">LET’S GET THIS FIXED</span><h2>Try these steps</h2></div><span className="progress-label">{completed.length} of {article.steps.length} done</span></div>{article.steps.map((step, i) => <button className={`step-row ${completed.includes(i) ? 'step-complete' : ''}`} key={`${article.id}-${i}`} onClick={() => setCompleted((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])}><span className="step-number">{completed.includes(i) ? <Check size={16}/> : String(i + 1).padStart(2, '0')}</span><span className="step-content"><b>Step {i + 1}</b><span>{step}</span></span><span className="step-check"><Check size={14}/></span></button>)}<div className="article-feedback"><div className="feedback-symbol">✳</div><div><b>Did this get you back on track?</b><span>Your feedback helps us keep this guide useful.</span></div><div className="feedback-actions"><button onClick={(e) => { e.currentTarget.textContent = 'Thanks!'; }}>Yes, thanks</button><button onClick={onRequest}>Not yet</button></div></div></article><aside className="article-sidebar"><div className="progress-card"><div className="progress-top"><span>YOUR PROGRESS</span><span>{completion}%</span></div><div className="progress-track"><span style={{ width: `${completion}%` }}/></div><p>Tap a step when you’ve tried it. You’ve got this.</p></div><div className="need-help-card"><div className="need-help-icon"><Headphones size={18}/></div><span className="eyebrow">STILL STUCK?</span><h3>We’ve got your back.</h3><p>Send our IT team a note and we’ll help you figure it out.</p><button onClick={onRequest}>Get more help <ArrowRight size={15}/></button></div><div className="safe-note"><Shield size={16}/><span>Never share your password or MFA code in a support request.</span></div></aside></div></div>;
}

function AssistantPage({ chat, value, setValue, onAsk, onOpen }) {
  const prompts = ['My Outlook isn’t synchronising', 'I can’t connect to the VPN', 'How do I reset my password?'];
  return <div className="assistant-page"><div className="assistant-heading"><div className="assistant-icon-large"><Sparkles size={22}/></div><div><div className="eyebrow">ENS TROUBLESHOOTING ASSISTANT</div><h1>A good place to <em>start.</em></h1><p>Describe what’s going on. I’ll find a guide that might help.</p></div><span className="demo-tag"><span/> DEMO MODE</span></div><div className="assistant-body"><div className="assistant-welcome"><div className="assistant-bot"><Sparkles size={19}/></div><div className="assistant-bubble"><b>Hi Junior, what’s giving you trouble?</b><p>Tell me what’s happening in your own words. I’ll look through our guides and point you in the right direction.</p><span className="assistant-disclaimer"><Lightbulb size={13}/> I’m a guide finder, not a person — if you’re stuck, our IT team is one click away.</span></div></div>{chat.map((item, i) => item.role === 'user' ? <div className="chat-user" key={i}><span>{item.text}</span><div className="avatar avatar-small">JM</div></div> : <div className="assistant-welcome" key={i}><div className="assistant-bot"><Sparkles size={17}/></div><div className="assistant-bubble"><b>{item.text}</b><div className="assistant-matches">{item.articles.map((a) => <button className="match-card" key={a.id} onClick={() => onOpen(a)}><span className="match-icon"><BookOpen size={15}/></span><span><b>{a.title}</b><small>{a.category} · {a.time} read</small></span><ChevronRight size={16}/></button>)}</div></div></div>)}<div className="suggestion-label">A FEW THINGS I CAN HELP WITH</div><div className="suggestion-row">{prompts.map((p) => <button key={p} onClick={() => onAsk(p)}>{p}<ArrowUpRight size={13}/></button>)}</div><form className="assistant-compose" onSubmit={(e) => { e.preventDefault(); onAsk(value); }}><textarea value={value} onChange={(e) => setValue(e.target.value)} placeholder="Describe your IT issue…" rows={2} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onAsk(value); } }}/><div className="compose-bottom"><span>Press <kbd>↵</kbd> to send · your message stays in this demo</span><button type="submit" disabled={!value.trim()}><Send size={15}/> Find a guide</button></div></form></div><div className="assistant-bottom-note"><ShieldAlert size={15}/> For security incidents or urgent access issues, contact the IT Service Desk directly.</div></div>;
}

function RequestsPage({ onNew, requests }) {
  const samples = [
    { id: 'ENS-2048', title: 'Access to shared project folder', status: 'In progress', tone: 'amber', date: 'Today, 09:14', category: 'Account access' },
    { id: 'ENS-1982', title: 'Teams camera not detected', status: 'Resolved', tone: 'green', date: '28 Nov 2026', category: 'Microsoft 365' },
  ];
  const requestList = [...requests, ...samples];
  const openCount = requestList.filter((r) => r.status !== 'Resolved').length;
  const resolvedCount = requestList.length - openCount;
  return <div className="page-view"><div className="page-topline"><div><div className="eyebrow">YOUR SUPPORT</div><h1>My <em>requests.</em></h1><p>Keep an eye on the help you’ve asked for.</p></div><button className="button-primary" onClick={onNew}><Plus size={16}/> New request</button></div><div className="request-summary"><div><span className="summary-icon"><Headphones size={17}/></span><span><b>{requestList.length}</b><small>Total requests</small></span></div><div><span className="request-status-dot amber-dot"/><span><b>{openCount}</b><small>Open</small></span></div><div><span className="request-status-dot green-dot"/><span><b>{resolvedCount}</b><small>Resolved</small></span></div></div><div className="request-table"><div className="table-title"><div><h3>Recent activity</h3><span>Sample requests and confirmations from this browser session</span></div><ListFilter size={17}/></div>{requestList.map((r) => <div className="request-row" key={r.id}><div className="request-symbol"><Headphones size={17}/></div><div className="request-details"><b>{r.title}</b><span>{r.id} <i/> {r.category}</span></div><span className={`request-status ${r.tone}`}><i/>{r.status}</span><span className="request-date">{r.date}</span><ChevronRight className="request-chevron" size={17}/></div>)}</div><div className="request-footnote"><Lightbulb size={16}/> This demo doesn’t connect to a ticketing system or save your description. Your confirmation is held in memory for this session only.</div></div>;
}

function AdminPage({ articles, usage, onCreate, onEdit, onArchive }) {
  const live = articles.filter((a) => !a.archived);
  const maxViews = Math.max(...live.map((a) => usage[a.id] || a.views || 0), 1);
  const analytics = [...live].sort((a, b) => (usage[b.id] || b.views || 0) - (usage[a.id] || a.views || 0)).slice(0, 5);
  return <div className="admin-page"><div className="admin-heading"><div><div className="eyebrow">ENS IT SERVICE DELIVERY</div><h1>Admin <em>console.</em></h1><p>Your knowledge base, at a glance.</p></div><button className="button-primary" onClick={onCreate}><Plus size={16}/> New article</button></div><div className="admin-demo-banner"><div className="demo-icon"><ShieldAlert size={17}/></div><span><b>Demo workspace</b> — changes save in this browser only. Nothing is published to ENS systems.</span><span className="demo-badge">LOCAL PREVIEW</span></div><div className="admin-stats"><div className="admin-stat"><span>ACTIVE ARTICLES <BookOpen size={15}/></span><b>{live.length}<small> / {articles.length}</small></b><i><ArrowUpRight size={13}/> Knowledge library</i></div><div className="admin-stat"><span>ARTICLES VIEWED <Activity size={15}/></span><b>{live.reduce((n, a) => n + (usage[a.id] || a.views || 0), 0).toLocaleString()}</b><i><ArrowDownRight size={13}/> Demo usage data</i></div><div className="admin-stat"><span>CATEGORIES <ListFilter size={15}/></span><b>{categories.filter((c) => live.some((a) => a.category === c.name)).length}<small> / 7</small></b><i><CheckCircle2 size={13}/> All areas covered</i></div></div><div className="admin-content-grid"><section className="admin-panel analytics-panel"><div className="panel-head"><div><div className="eyebrow">WHAT’S HELPING</div><h2>Most-read guides</h2></div><span className="period-chip">ALL TIME <ChevronDown size={12}/></span></div><div className="analytics-list">{analytics.map((a, i) => { const views = usage[a.id] || a.views || 0; return <div className="analytics-item" key={a.id}><span className="analytics-rank">0{i + 1}</span><span className="analytics-name"><b>{a.title}</b><small>{a.category}</small></span><div className="bar-track"><span style={{ width: `${Math.max(4, views / maxViews * 100)}%` }}/></div><span className="analytics-views">{views.toLocaleString()}</span></div>; })}</div><div className="analytics-note"><Activity size={14}/> Demo view counts seed the chart; opening a guide adds a local visit.</div></section><section className="admin-panel category-panel"><div className="panel-head"><div><div className="eyebrow">LIBRARY HEALTH</div><h2>By category</h2></div></div><div className="category-health">{categories.map((c) => { const count = live.filter((a) => a.category === c.name).length; return <div key={c.name}><span className={`health-icon ${c.color}`}><c.icon size={14}/></span><span>{c.name}</span><b>{count}</b><div className="health-track"><span style={{ width: `${count ? Math.max(8, count / 3 * 100) : 0}%` }}/></div></div>; })}</div></section></div><section className="admin-panel article-management"><div className="panel-head"><div><div className="eyebrow">KEEP IT CURRENT</div><h2>Manage articles <span className="table-count">{articles.length}</span></h2></div><button className="text-link" onClick={onCreate}>Create guide <Plus size={15}/></button></div><div className="manage-table-head"><span>ARTICLE</span><span>CATEGORY</span><span>STATUS</span><span>UPDATED</span><span/></div>{articles.map((a) => <div className={`manage-row ${a.archived ? 'archived-row' : ''}`} key={a.id}><div className="manage-title"><span className="table-book"><BookOpen size={15}/></span><b>{a.title}</b></div><span className="manage-category">{a.category}</span><span><i className={`article-state ${a.archived ? 'state-archived' : ''}`}/>{a.archived ? 'Archived' : 'Published'}</span><span className="manage-updated">{a.updated || 'Recently'}</span><div className="manage-actions"><button onClick={() => onEdit(a)} title="Edit"><Pencil size={14}/></button><button onClick={() => onArchive(a)} title={a.archived ? 'Restore' : 'Archive'}>{a.archived ? <Check size={14}/> : <Archive size={14}/>}</button></div></div>)}</section></div>;
}

function RequestModal({ onClose, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    const category = new FormData(event.currentTarget).get('category');
    onSubmit({ category });
  }

  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="modal-card request-modal">
      <div className="modal-top"><span className="modal-icon"><Headphones size={19}/></span><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <div className="eyebrow">ENS IT SERVICE DESK</div>
      <h2>Let’s get you <em>sorted.</em></h2>
      <p className="modal-lede">This front-end demo won’t send or save your name or description. Only a generic confirmation appears for this session.</p>
      <form onSubmit={handleSubmit}>
        <label>Your name<input required defaultValue="Junior Malinga"/></label>
        <div className="form-two">
          <label>What do you need help with?<select name="category" defaultValue="Microsoft 365"><option>Microsoft 365</option><option>Hardware</option><option>Account access</option><option>Connectivity</option><option>Printing</option><option>Software</option><option>Security</option><option>Something else</option></select></label>
          <label>How urgent is it?<select defaultValue="Normal"><option>Normal</option><option>High — blocking my work</option><option>Urgent — security or access risk</option></select></label>
        </div>
        <label>What’s happening?<textarea required rows={4} placeholder="Include any error messages and what you’ve already tried…"/></label>
        <label className="file-label"><span><Plus size={15}/> Add a screenshot <small>Optional · not uploaded in this demo</small></span><input type="file" disabled/></label>
        <div className="modal-safe"><Shield size={14}/> Don’t include passwords, MFA codes, or sensitive personal information.</div>
        <div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary"><Send size={14}/> Submit request</button></div>
      </form>
    </div>
  </div>;
}

function ArticleModal({ article, onClose, onSubmit }) {
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div className="modal-card editor-modal"><div className="modal-top"><span className="modal-icon"><FilePlus2 size={19}/></span><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div><div className="eyebrow">KNOWLEDGE LIBRARY</div><h2>{article ? 'Edit this' : 'Create a new'} <em>guide.</em></h2><p className="modal-lede">Keep instructions clear, practical and safe for your colleagues.</p><form onSubmit={onSubmit}><label>Article title<input name="title" required defaultValue={article?.title || ''} placeholder="e.g. Connect to the ENS VPN"/></label><div className="form-two"><label>Category<select name="category" defaultValue={article?.category || 'Microsoft 365'}>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select></label><label>Topic<input name="topic" defaultValue={article?.topic || ''} placeholder="e.g. Outlook"/></label></div><label>Short summary<input name="summary" required defaultValue={article?.summary || ''} placeholder="What will this guide help someone do?"/></label><div className="form-two"><label>Estimated time<input name="time" defaultValue={article?.time || '3 min'} placeholder="3 min"/></label></div><label>Step-by-step instructions <small className="label-hint">Put each step on a new line</small><textarea name="steps" required rows={6} defaultValue={article?.steps.join('\n') || ''} placeholder={'Check your connection\nRestart the application\nTry again and note any error'} /></label><div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary"><Check size={15}/> {article ? 'Save changes' : 'Publish guide'}</button></div></form></div></div>;
}

export default App;
