import { useEffect, useState, type ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowRight, CalendarDays, ChevronRight, CircleUserRound, ExternalLink,
  LayoutDashboard, Menu, Newspaper, Settings, ShieldCheck,
  Trophy, Users, WifiOff, X, Bell, Search, Upload, MoreHorizontal, TrendingUp,
  Clock3, Plus, FileText, Image, Check, LogOut,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import './App.css'

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=82`

function Crest({ size = 56 }: { size?: number }) {
  return <img src="/logo-fcmed.png" width={size} height={size} alt="Blason FC Médiatrice" className="crest" />
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  const links = [['/', 'Accueil'], ['/equipe', 'Équipe 1'], ['/academie', 'Académie'], ['/actualites', 'Actualités'], ['/club', 'Le club']]
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Accueil FC Médiatrice">
          <Crest size={52} /><div><strong>FC MÉDIATRICE</strong><span>MATADI · RDC</span></div>
        </Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Navigation principale">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
          <Link className="nav-ticket" to="/academie">Nous rejoindre <ArrowRight size={17} /></Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><div className="footer-brand"><Crest size={64} /><strong>FC MÉDIATRICE</strong></div><p>Une école de football exigeante au cœur de Matadi. Fondée en 2024.</p></div>
        <div><h3>Le club</h3><Link to="/equipe">Équipe première</Link><Link to="/academie">Académie</Link><Link to="/actualites">Actualités</Link></div>
        <div><h3>Liens utiles</h3><Link to="/club">Le club & éthique</Link><Link to="/club">Sponsoring</Link><Link to="/club">Nous contacter</Link></div>
        <div><h3>Nous suivre</h3><div className="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a></div></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 FC Médiatrice</span><span>Matadi · RDC</span></div>
    </footer>
  )
}

function PublicLayout({ children }: { children: ReactNode }) {
  return <><Header /><main>{children}</main><Footer /></>
}

function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return <div className="section-head"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>{action}</div>
}

function MatchBanner() {
  return (
    <section className="match-strip">
      <div className="container match-strip-inner">
        <div className="live-pill"><span />PROCHAIN MATCH</div>
        <div className="match-team"><Crest size={38} /><strong>FC MÉDIATRICE</strong></div>
        <div className="match-vs"><span>JOUR 12 · EUMA</span><strong>18:00</strong></div>
        <div className="match-team away"><span className="opponent">FC</span><strong>V. KINTE</strong></div>
        <div className="match-date"><CalendarDays size={18} /><span>DIM. 27 DÉC.</span></div>
      </div>
    </section>
  )
}

function Home() {
  const news = [
    { img: photo('photo-1579952363873-27f3bade9f55'), tag: 'ÉQUIPE 1', title: 'Une victoire acquise dans la détermination', date: '20 Déc. 2026' },
    { img: photo('photo-1553778263-73a83bab9b0c'), tag: 'ACADÉMIE', title: 'Le stage U15 ouvre ses portes', date: '18 Déc. 2026' },
    { img: photo('photo-1522778119026-d647f0596c20'), tag: 'CLUB', title: 'Trois nouveaux partenaires à nos côtés', date: '15 Déc. 2026' },
  ]
  return (
    <>
      <section className="hero">
        <img className="hero-image" src={photo('photo-1574629810360-7efbbe195018')} alt="Match de football du FC Médiatrice" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-kicker">FORGER DEMAIN · MATADI</span>
          <h1>L'EXIGENCE<br />FAIT LE CLUB.</h1>
          <p>Une équipe, une académie, une identité.<br />Nous représentons fièrement Matadi.</p>
          <div className="hero-actions"><Link className="button primary" to="/equipe">Découvrir le club <ArrowRight size={18} /></Link><Link className="button ghost" to="/academie">L'académie</Link></div>
        </div>
      </section>
      <MatchBanner />
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="LA UNE" title="Dernières nouvelles" action={<Link className="text-link" to="/actualites">Toutes les actus <ArrowRight size={17} /></Link>} />
          <div className="news-grid">
            {news.map((item, i) => <article className={i === 0 ? 'news-card featured' : 'news-card'} key={item.title}>
              <Link to="/actualites" className="news-image"><img src={item.img} alt="" /><span>{item.tag}</span></Link>
              <div className="news-body"><time>{item.date}</time><h3><Link to="/actualites">{item.title}</Link></h3><Link to="/actualites" className="card-arrow" aria-label={`Lire ${item.title}`}><ChevronRight /></Link></div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="academy-band">
        <div className="academy-photo"><img src={photo('photo-1553778263-73a83bab9b0c')} alt="Jeunes joueurs à l'entraînement" /></div>
        <div className="academy-copy"><span className="eyebrow">L'ÉCOLE DU FOOTBALL</span><h2>L'ACADEMY<br />MÉDIATRICE</h2><p>U13 · U15 · U17 · U20</p><p>Former les joueurs de demain, par l'exigence sportive, l'éducation et les valeurs humaines.</p><Link className="button primary" to="/academie">Pré-inscrire mon enfant <ArrowRight size={18} /></Link></div>
      </section>
      <section className="section results-section">
        <div className="container">
          <SectionTitle eyebrow="SENIOR" title="Les derniers résultats" action={<Link className="text-link" to="/equipe">Voir le calendrier <ArrowRight size={17} /></Link>} />
          <div className="results-card">
            {[['FC MÉDIATRICE','BAMBU FC','2','1','VICTOIRE'],['OC MATADI','FC MÉDIATRICE','0','0','NUL'],['FC MÉDIATRICE','T. DE LUKULA','3','0','VICTOIRE']].map(r => <div className="result-row" key={r[0]+r[1]}><span className="result-date">20 DÉC</span><strong>{r[0]}</strong><span className="score">{r[2]}<b>–</b>{r[3]}</span><strong>{r[1]}</strong><span className={r[4]==='VICTOIRE'?'win':'draw'}>{r[4]}</span></div>)}
          </div>
        </div>
      </section>
    </>
  )
}

function Team() {
  const players = [['1','Arthur Kitenge','Gardien'],['4','Joel Mbundu','Défenseur'],['7','Junior Nsumbu','Milieu'],['9','David Luyindula','Attaquant'],['11','Kevin Nzuzi','Attaquant'],['16','Patrick Mayala','Gardien']]
  return <><PageHero title="Équipe Première" crumb="ÉQUIPE 1" image={photo('photo-1517466787929-bc90951d0974')} /><div className="container team-page">
    <div className="tab-row"><button className="active">Effectif</button><button>Calendrier</button><button>Résultats</button><button>Classement</button></div>
    <SectionTitle eyebrow="SAISON 2026–2027" title="Notre effectif" />
    <div className="player-grid">{players.map(([num,name,pos]) => <article className="player-card" key={name}><div className="shirt"><span>{num}</span></div><div><h3>{name}</h3><p>{pos}</p></div></article>)}</div>
  </div></>
}

function PageHero({ title, crumb, image }: { title: string; crumb: string; image: string }) {
  return <section className="page-hero"><img src={image} alt="" /><div /><div className="container"><span>{crumb}</span><h1>{title}</h1></div></section>
}

function Academy() {
  const [sent,setSent]=useState(false)
  const submit=(e:React.FormEvent)=>{e.preventDefault();setSent(true)}
  return <><PageHero title="Académie" crumb="FORMER DEMAIN" image={photo('photo-1553778263-73a83bab9b0c')} /><div className="container academy-page">
    <div className="academy-intro"><div><span className="eyebrow">NOS CATÉGORIES</span><h2>UNE VOIE POUR CHAQUE TALENT</h2></div><p>Un encadrement adapté, des éducateurs diplômés et un suivi pédagogique tout au long de la saison.</p></div>
    <div className="category-grid">{['U13','U15','U17','U20'].map((cat,i)=><article className="category-card" key={cat}><div className={`category-icon c${i}`}><Trophy /></div><span>CATÉGORIE</span><h3>{cat}</h3><p>{['2009 · 2013','2007 · 2011','2005 · 2009','2002 · 2006'][i]}</p><div><Clock3 /> Lun. · Mer. · Sam.</div></article>)}</div>
    <section className="preform"><div><span className="eyebrow">PRE-INSCRIPTION 2026–2027</span><h2>REJOINDRE<br />L'ACADÉMIE</h2><p>Pour les jeunes âgés de 11 à 20 ans. Les données sensibles ne sont jamais publiées.</p></div>{sent?<div className="success" role="status"><Check size={42}/><h3>Demande enregistrée</h3><p>Notre équipe vous contactera prochainement.</p></div>:<form onSubmit={submit}><label>Nom complet de l'enfant<input required name="name" /></label><label>Catégorie souhaitée<select name="category"><option>U13</option><option>U15</option><option>U17</option><option>U20</option></select></label><label>Téléphone du parent<input required type="tel" name="phone" /></label><label>Votre message<textarea name="message" rows={3} /></label><button className="button primary" type="submit">Envoyer la demande <ArrowRight size={18}/></button></form>}</section>
  </div></>
}

function News() {
  return <><PageHero title="Actualités" crumb="LE CLUB EN IMAGES" image={photo('photo-1518091043644-c1d4457512c6')} /><div className="container news-page"><SectionTitle eyebrow="ACTUALITÉS" title="Toutes les nouvelles" /><div className="long-news">{[
    ["Une fin d'année forte pour notre équipe",'ÉQUIPE 1','22 Décembre 2026',photo('photo-1579952363873-27f3bade9f55')],
    ['Les U17 brillent au tournoi régional','ACADÉMIE','19 Décembre 2026',photo('photo-1553778263-73a83bab9b0c')],
  ].map(n=><article key={n[0]}><img src={n[3]} alt="" /><div><span>{n[1]}</span><time>{n[2]}</time><h2>{n[0]}</h2><Link to="#" className="text-link">Lire l'article <ArrowRight size={16}/></Link></div></article>)}</div></div></>
}

function Club() {
  return <><PageHero title="Le Club" crumb="NOTRE IDENTITÉ" image={photo('photo-1522778119026-d647f0596c20')} /><section className="container club-page"><div className="club-story"><Crest size={110}/><span className="eyebrow">FONDÉ EN 2024</span><h2>UNE ÉQUIPE.<br/>UNE VISION.<br/>UN HÉRITAGE.</h2><p>Le FC Médiatrice rassemble les talents de Matadi autour d'une ambition claire : développer le football congolais, former les jeunes et créer une fierté collective.</p></div><div className="values"><article><ShieldCheck/><h3>Éthique</h3><p>Respect, intégrité et protection de tous les joueurs.</p></article><article><Users/><h3>Communauté</h3><p>Un club ouvert aux familles, bénévoles et partenaires.</p></article><article><Trophy/><h3>Exigence</h3><p>Une progression sportive encadrée et durable.</p></article></div></section></>
}

function OfflineBanner() {
  const [offline,setOffline]=useState(!navigator.onLine)
  useEffect(()=>{const on=()=>setOffline(true),off=()=>setOffline(false);window.addEventListener('offline',on);window.addEventListener('online',off);return()=>{window.removeEventListener('offline',on);window.removeEventListener('online',off)}},[])
  if(!offline)return null
  return <div className="offline-banner"><WifiOff size={16}/> Vous êtes hors ligne — les contenus disponibles restent accessibles.</div>
}

/* Admin */
const adminMenu = [
  ['/', 'Tableau de bord', LayoutDashboard], ['/articles','Articles',Newspaper], ['/matchs','Matchs',Trophy],
  ['/academie','Inscriptions',Users], ['/joueurs','Effectif',CircleUserRound], ['/medias','Médias',Image], ['/parametres','Paramètres',Settings],
] as const

function Admin() {
  const [side,setSide]=useState(true)
  return <div className="admin-shell">
    <aside className={side?'admin-side':'admin-side collapsed'}>
      <Link className="admin-brand" to="/admin"><Crest size={44}/>{side&&<strong>FCM<br/><span>BACK-OFFICE</span></strong>}</Link>
      <nav>{adminMenu.map(([to,label,Icon])=>{const full='/admin'+(to==='/'?'':to);return <NavLink to={full} end={to==='/'} key={label}><Icon size={19}/>{side&&<span>{label}</span>}</NavLink>})}</nav>
      <div className="admin-profile"><div>JM</div>{side&&<><p><strong>Jean Mbala</strong><span>Administrateur</span></p><LogOut size={18}/></>}</div>
    </aside>
    <div className="admin-main">
      <header className="admin-top"><button onClick={()=>setSide(!side)} aria-label="Basculer le menu"><Menu/></button><div className="admin-search"><Search/><input placeholder="Rechercher..." aria-label="Rechercher"/></div><button className="icon-button" aria-label="Notifications"><Bell/><span/></button><Link to="/" className="view-site">Voir le site <ExternalLink size={15}/></Link></header>
      <Routes>
        <Route index element={<Dashboard/>}/>
        <Route path="articles" element={<AdminTable title="Articles" kind="article"/>}/>
        <Route path="matchs" element={<AdminTable title="Matchs & résultats" kind="match"/>}/>
        <Route path="academie" element={<AdminTable title="Pré-inscriptions académie" kind="academy"/>}/>
        <Route path="joueurs" element={<AdminTable title="Joueurs & éducateurs" kind="player"/>}/>
        <Route path="medias" element={<MediaPage/>}/>
        <Route path="parametres" element={<SettingsPage/>}/>
      </Routes>
    </div>
  </div>
}

function Dashboard() {
  const stats: [string,string,string,LucideIcon][]=[
    ['Articles publiés','18','+3 ce mois',FileText],
    ['Matchs à venir','4','Dont 2 à domicile',CalendarDays],
    ['Inscriptions','12','6 à traiter',Users],
    ['Joueurs actifs','68','Senior + académie',Trophy],
  ]
  return <div className="admin-content"><div className="admin-title"><div><span>DIMANCHE 22 DÉCEMBRE</span><h1>Tableau de bord</h1></div><button className="button primary"><Plus size={17}/> Nouvelle publication</button></div>
    <div className="stats-grid">{stats.map(([title,value,note,Icon])=>{const I=Icon as typeof FileText;return <article key={String(title)}><div className="stat-icon"><I/></div><span>{title}</span><strong>{value}</strong><p><TrendingUp/> {note}</p></article>})}</div>
    <div className="dashboard-grid"><section><div className="panel-head"><h2>Activité récente</h2><button>Tout voir</button></div>{[['Article publié','Victoire contre Bambú FC','Il y a 2 h'],['Inscription reçue','U15 — Junior Nsumbu','Il y a 4 h'],['Résultat ajouté','OC Matadi 0–0 FCM','Hier']].map(a=><div className="activity" key={a[0]}><div className="activity-dot"/><div><strong>{a[0]}</strong><span>{a[1]}</span></div><time>{a[2]}</time></div>)}</section><section><div className="panel-head"><h2>Prochains matchs</h2><button>Calendrier</button></div>{[['27 Déc','FC MÉDIATRICE','VS','V. Kinshasa'],['04 Jan','OC Matadi','VS','FC MÉDIATRICE']].map(m=><div className="admin-match" key={m[0]}><span>{m[0]}</span><strong>{m[1]}</strong><em>{m[2]}</em><strong>{m[3]}</strong></div>)}</section></div>
  </div>
}

function AdminTable({title,kind}:{title:string;kind:string}) {
  const rows=kind==='academy'?[
    ['JM','Junior Mbala','U15','En attente'],['AN','Alice Nsuka','U13','En attente'],['PL','Patrick Luvumbu','U17','Validé']
  ]:kind==='article'?[
    ['Victoire contre Bambú FC','Équipe 1','Publié','20 Déc 2026'],['Stage U15 : les inscriptions','Académie','Brouillon','18 Déc 2026'],['Nos partenaires locaux','Club','Publié','15 Déc 2026']
  ]:kind==='match'?[
    ['27 Déc 2026','FC Médiatrice','V. Kinshasa','À venir'],['20 Déc 2026','FC Médiatrice','Bambú FC','2–1'],['14 Déc 2026','OC Matadi','FC Médiatrice','0–0']
  ]:[['01','Arthur Kitenge','Gardien','Actif'],['04','Joel Mbundu','Défenseur','Actif'],['09','David Luyindula','Attaquant','Actif']]
  return <div className="admin-content"><div className="admin-title"><div><span>GESTION</span><h1>{title}</h1></div><button className="button primary"><Plus size={17}/> Ajouter</button></div><section className="table-panel"><div className="table-toolbar"><div className="admin-search"><Search/><input placeholder="Rechercher..." aria-label="Rechercher"/></div><button>Filtrer</button></div><table><thead><tr>{rows[0].map((h,i)=><th key={i}>{i===0?'ID / élément':h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{j===r.length-1?<span className={c==='En attente'?'status amber':'status green'}>{c}</span>:c}</td>)}</tr>)}</tbody></table></section></div>
}

function MediaPage(){return <div className="admin-content"><div className="admin-title"><div><span>MÉDIAS R2</span><h1>Bibliothèque</h1></div><button className="button primary"><Upload size={17}/> Téléverser</button></div><div className="media-grid">{[1,2,3,4,5,6].map(i=><div key={i}><img src={photo(['photo-1579952363873-27f3bade9f55','photo-1553778263-73a83bab9b0c','photo-1522778119026-d647f0596c20','photo-1517466787929-bc90951d0974','photo-1518091043644-c1d4457512c6','photo-1574629810360-7efbbe195018'][i-1])} alt={`Média ${i}`}/><button aria-label="Options"><MoreHorizontal/></button></div>)}</div></div>}
function SettingsPage(){return <div className="admin-content"><div className="admin-title"><div><span>CONFIGURATION</span><h1>Paramètres du club</h1></div><button className="button primary">Enregistrer</button></div><section className="settings-panel"><label>Nom du club<input defaultValue="FC Médiatrice"/></label><label>Ville<input defaultValue="Matadi"/></label><label>Saison active<input defaultValue="2026–2027"/></label><div className="toggle-row"><div><strong>Mode hors-ligne</strong><span>Activer le cache des contenus publics</span></div><button className="toggle on" aria-label="Activer le cache"><span/></button></div></section></div>}

function NotFound(){return <div className="not-found"><Crest size={90}/><h1>Page introuvable</h1><Link className="button primary" to="/">Retour à l'accueil</Link></div>}

export default function App() {
  return <BrowserRouter><OfflineBanner/><Routes>
    <Route path="/*" element={<PublicLayout><Routes><Route index element={<Home/>}/><Route path="equipe" element={<Team/>}/><Route path="academie" element={<Academy/>}/><Route path="actualites" element={<News/>}/><Route path="club" element={<Club/>}/><Route path="*" element={<NotFound/>}/></Routes></PublicLayout>}/>
    <Route path="/admin/*" element={<Admin/>}/>
  </Routes></BrowserRouter>
}
