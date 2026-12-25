import { useCallback, useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, CircleAlert, Droplets, LocateFixed, MapPin, Menu, Plus, RefreshCw, ShieldCheck, Waves, X } from 'lucide-react'
import { getReports, getReportById, createReport, confirmReport } from './services/reports.js'
import { ReportMap } from './components/ReportMap.jsx'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx'
import { CATEGORY_KEYS, SEVERITIES, STATUSES, formatDate, validateReport } from './utils/reports.js'
import './App.css'

function AppShell() {
  const { t, lang, setLang } = useLanguage()
  const [reports, setReports] = useState([])
  const [loadState, setLoadState] = useState('loading')
  const [loadError, setLoadError] = useState('')
  const [filters, setFilters] = useState({ category: 'all', status: 'all', search: '' })
  const [menuOpen, setMenuOpen] = useState(false)
  const refreshReports = useCallback(async () => {
    setLoadState('loading'); setLoadError('')
    try { setReports(await getReports()); setLoadState('ready') }
    catch (error) { setLoadError(error.message || t('loadError')); setLoadState(error.code === 'not_configured' ? 'unconfigured' : 'error') }
  }, [t])
  useEffect(() => { refreshReports() }, [refreshReports])
  const visibleReports = useMemo(() => reports.filter((report) => {
    const categoryMatch = filters.category === 'all' || report.category === filters.category
    const statusMatch = filters.status === 'all' || report.status === filters.status
    const searchMatch = !filters.search || `${report.area} ${report.description}`.toLowerCase().includes(filters.search.toLowerCase())
    return categoryMatch && statusMatch && searchMatch
  }), [reports, filters])
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand" aria-label="PaaniPak home" onClick={() => setMenuOpen(false)}><span className="brand-mark"><Droplets size={21} strokeWidth={2.6} /></span><span className="brand-name">paani<span>pak</span><small>COMMUNITY WATER WATCH</small></span></Link>
      <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? t('closeMenu') : t('openMenu')} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={t('primaryNav')}><NavLink to="/" end onClick={() => setMenuOpen(false)}>{t('dashboard')}</NavLink><NavLink to="/map" onClick={() => setMenuOpen(false)}>{t('map')}</NavLink><NavLink to="/report" className="nav-report" onClick={() => setMenuOpen(false)}><Plus size={16} />{t('reportIssue')}</NavLink></nav>
      <div className="header-tools"><span className="city-label"><MapPin size={14} /> Karachi</span><label className="language-control"><span className="sr-only">{t('language')}</span><select value={lang} onChange={(event) => setLang(event.target.value)} aria-label={t('language')}><option value="en">EN</option><option value="ur">اردو</option><option value="roman">RU</option></select></label></div>
    </header>
    <main className="page-wrap"><Routes>
      <Route path="/" element={<Dashboard reports={visibleReports} allReports={reports} state={loadState} error={loadError} filters={filters} setFilters={setFilters} onRetry={refreshReports} />} />
      <Route path="/map" element={<MapPage reports={visibleReports} state={loadState} error={loadError} filters={filters} setFilters={setFilters} onRetry={refreshReports} />} />
      <Route path="/report" element={<ReportPage onCreated={refreshReports} />} />
      <Route path="/reports/:reportId" element={<ReportDetails onConfirmed={refreshReports} />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main>
    <footer className="site-footer"><span><span className="footer-dot" /> {t('communitySignal')}</span><span>{t('footerNote')}</span></footer>
  </div>
}

function PageHeading({ eyebrow, title, description, action }) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div> }

function Dashboard({ reports, allReports, state, error, filters, setFilters, onRetry }) {
  const { t } = useLanguage()
  const categoryCounts = Object.fromEntries(CATEGORY_KEYS.map((key) => [key, allReports.filter((report) => report.category === key).length]))
  return <>
    <section className="dashboard-hero">
      <div className="dashboard-hero-copy">
        <div className="hero-edition"><span>01</span><i />{t('karachiPakistan')}</div>
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroIntro')}</p>
        <div className="hero-actions"><Link className="button button-primary" to="/report"><Plus size={17} />{t('reportIssue')}<ArrowRight size={16} /></Link><Link className="hero-text-link" to="/map">{t('exploreMap')}<ArrowRight size={15} /></Link></div>
        <div className="hero-trust"><ShieldCheck size={15} /><span>{t('trustNote')}</span></div>
      </div>
      <div className="hero-map-card">
        <div className="hero-map-top"><span><i />{t('locationView')}</span><span>24.86° N&nbsp; / &nbsp;67.00° E</span></div>
        <div className="hero-map-canvas"><ReportMap reports={reports} state={state === 'unconfigured' ? 'ready' : state} interactive={false} /></div>
        <div className="hero-map-bottom"><div className="hero-map-place"><span>PAKISTAN · 01</span><strong>Karachi</strong><small>{t('communitySignal')}</small></div><Link to="/map" aria-label={t('openFullMap')}><ArrowRight size={18} /></Link></div>
        {state === 'unconfigured' && <div className="hero-map-notice"><CircleAlert size={14} />{t('connectDatabase')}</div>}
      </div>
    </section>
    <section className="stat-grid" aria-label={t('reportSummary')}><article className="stat-card stat-total"><div className="stat-top"><span>{t('reportsLogged')}</span><span className="stat-icon"><Waves size={17} /></span></div><strong>{state === 'ready' ? allReports.length : '—'}</strong><small>{t('communityReports')}</small></article>{CATEGORY_KEYS.slice(0, 3).map((key) => <article className="stat-card" key={key}><div className="stat-top"><span>{t(key)}</span><span className={`category-mark mark-${key}`} /></div><strong>{state === 'ready' ? categoryCounts[key] : '—'}</strong><small>{t('reports')}</small></article>)}</section>
    <section className="dashboard-feed panel"><div className="feed-heading"><div><div className="eyebrow">{t('communityFeed')}</div><h2>{t('recentReports')}</h2></div><p>{t('dashboardIntro')}</p><Link className="feed-map-link" to="/map">{t('openMap')}<ArrowRight size={15} /></Link></div><FilterBar filters={filters} setFilters={setFilters} /><ReportList reports={reports.slice(0, 5)} state={state} error={error} onRetry={onRetry} filtered={filters.category !== 'all' || filters.status !== 'all' || Boolean(filters.search)} onClear={() => setFilters({ category: 'all', status: 'all', search: '' })} /></section>
    <div className="trust-note"><ShieldCheck size={17} /><span><strong>{t('communitySignal')}</strong> {t('trustNote')}</span></div>
  </>
}

function FilterBar({ filters, setFilters, compact = false }) {
  const { t } = useLanguage()
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  return <div className={`filter-bar ${compact ? 'filter-compact' : ''}`}><label><span className="sr-only">{t('filterCategory')}</span><select value={filters.category} onChange={(event) => update('category', event.target.value)}><option value="all">{t('allCategories')}</option>{CATEGORY_KEYS.map((key) => <option value={key} key={key}>{t(key)}</option>)}</select></label><label><span className="sr-only">{t('filterStatus')}</span><select value={filters.status} onChange={(event) => update('status', event.target.value)}><option value="all">{t('allStatuses')}</option>{STATUSES.map((status) => <option value={status} key={status}>{t(status)}</option>)}</select></label>{!compact && <label className="search-field"><span className="sr-only">{t('searchArea')}</span><input value={filters.search} onChange={(event) => update('search', event.target.value)} placeholder={t('searchArea')} /></label>}{(filters.category !== 'all' || filters.status !== 'all' || filters.search) && <button className="clear-filters" onClick={() => setFilters({ category: 'all', status: 'all', search: '' })}>{t('clearFilters')}</button>}</div>
}

function ReportList({ reports, state, error, onRetry, filtered = false, onClear }) {
  const { t } = useLanguage()
  if (state === 'loading') return <div className="state-box"><span className="loader" />{t('loadingReports')}</div>
  if (state === 'unconfigured') return <div className="state-box state-empty"><span className="state-icon"><CircleAlert size={20} /></span><h3>{t('connectDatabase')}</h3><p>{t('connectDatabaseHelp')}</p></div>
  if (state === 'error') return <div className="state-box state-error"><span className="state-icon"><CircleAlert size={20} /></span><h3>{t('reportsUnavailable')}</h3><p>{error || t('loadError')}</p><button className="button button-quiet" onClick={onRetry}><RefreshCw size={15} />{t('tryAgain')}</button></div>
  if (!reports.length) return <div className="state-box state-empty"><span className="state-icon"><Droplets size={20} /></span><h3>{filtered ? t('noMatchingReports') : t('noReports')}</h3><p>{filtered ? t('noMatchingReportsHelp') : t('noReportsHelp')}</p>{filtered ? <button className="button button-quiet" onClick={onClear}>{t('clearFilters')}</button> : <Link className="button button-quiet" to="/report"><Plus size={15} />{t('reportIssue')}</Link>}</div>
  return <div className="report-list">{reports.map((report) => <ReportCard report={report} key={report.id} />)}</div>
}

function ReportCard({ report }) {
  const { t } = useLanguage()
  return <Link className="report-card" to={`/reports/${report.id}`}><span className={`report-symbol mark-${report.category}`}><CategoryIcon category={report.category} /></span><span className="report-main"><span className="report-kicker">{t(report.category)} <span className="middot">·</span> {report.area}</span><strong>{report.description}</strong><span className="report-meta"><span className={`status status-${report.status}`}>{t(report.status)}</span><span className={`severity severity-${report.severity}`}>{t(report.severity)} {t('severity')}</span><span>{formatDate(report.created_at, t('locale'))}</span></span></span><span className="report-count"><strong>{report.confirmation_count ?? 0}</strong><small>{t('confirmations')}</small></span><ArrowRight className="report-arrow" size={16} /></Link>
}
function CategoryIcon({ category }) { if (category === 'urban_flooding') return <Waves size={17} />; if (category === 'water_accessibility') return <MapPin size={17} />; return <Droplets size={17} /> }

function MapPage({ reports, state, error, filters, setFilters, onRetry }) {
  const { t } = useLanguage()
  return <><PageHeading eyebrow={t('locationView')} title={t('reportsMap')} description={t('mapIntro')} /><div className="map-toolbar"><FilterBar filters={filters} setFilters={setFilters} /><span className="map-result-count">{state === 'ready' ? `${reports.length} ${t('reports')}` : '—'}</span></div>{state === 'error' && <div className="inline-error"><CircleAlert size={17} />{error || t('loadError')}<button onClick={onRetry}>{t('tryAgain')}</button></div>}{state === 'unconfigured' && <div className="inline-error"><CircleAlert size={17} />{t('connectDatabaseHelp')}</div>}<div className="map-layout"><div className="large-map"><ReportMap reports={reports} state={state} interactive /></div><aside className="map-side panel"><div className="section-heading"><div><div className="eyebrow">{t('communityFeed')}</div><h2>{t('visibleReports')}</h2></div></div><ReportList reports={reports} state={state} error={error} onRetry={onRetry} filtered={filters.category !== 'all' || filters.status !== 'all' || Boolean(filters.search)} onClear={() => setFilters({ category: 'all', status: 'all', search: '' })} /></aside></div></>
}

function ReportPage({ onCreated }) {
  const { t } = useLanguage(); const navigate = useNavigate()
  const [form, setForm] = useState({ category: '', description: '', area: '', latitude: null, longitude: null, severity: 'medium' })
  const [errors, setErrors] = useState({}); const [saving, setSaving] = useState(false); const [saveError, setSaveError] = useState(''); const [locating, setLocating] = useState(false); const [locationNotice, setLocationNotice] = useState('')
  const set = (key, value) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })) }
  const useCurrentLocation = () => {
    setLocationNotice('')
    if (!navigator.geolocation) { setLocationNotice(t('locationUnsupported')); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const latitude = Number(coords.latitude.toFixed(3)); const longitude = Number(coords.longitude.toFixed(3))
      if (latitude < 24.7 || latitude > 25.2 || longitude < 66.8 || longitude > 67.4) { setLocationNotice(t('locationOutside')); setLocating(false); return }
      setForm((current) => ({ ...current, latitude, longitude })); setErrors((current) => ({ ...current, location: '' })); setLocationNotice(t('currentLocationSet')); setLocating(false)
    }, (error) => {
      setLocationNotice(error.code === error.PERMISSION_DENIED ? t('locationPermissionDenied') : error.code === error.TIMEOUT ? t('locationTimedOut') : t('locationUnavailable'))
      setLocating(false)
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 })
  }
  const submit = async (event) => { event.preventDefault(); const validation = validateReport(form); setErrors(validation); setSaveError(''); if (Object.values(validation).some(Boolean)) return; setSaving(true); try { const report = await createReport(form); await onCreated(); navigate(`/reports/${report.id}`) } catch (error) { setSaveError(error.message || t('saveError')) } finally { setSaving(false) } }
  return <><PageHeading eyebrow={t('communityReport')} title={t('reportTitle')} description={t('reportIntro')} /><div className="form-layout"><form className="report-form panel" onSubmit={submit} noValidate>
    <div className="form-row"><label htmlFor="category">{t('issueCategory')} <span className="required">*</span></label><select id="category" value={form.category} onChange={(event) => set('category', event.target.value)} aria-invalid={Boolean(errors.category)}><option value="">{t('chooseCategory')}</option>{CATEGORY_KEYS.map((key) => <option value={key} key={key}>{t(key)}</option>)}</select>{errors.category && <FieldError text={t(errors.category)} />}</div>
    <div className="form-row"><div className="label-line"><label htmlFor="description">{t('description')} <span className="required">*</span></label><span className="char-count">{form.description.length}/1000</span></div><textarea id="description" rows="5" maxLength="1000" value={form.description} onChange={(event) => set('description', event.target.value)} placeholder={t('descriptionPlaceholder')} aria-invalid={Boolean(errors.description)} />{errors.description && <FieldError text={t(errors.description)} />}</div>
    <div className="form-row"><label htmlFor="area">{t('areaName')} <span className="required">*</span></label><input id="area" value={form.area} onChange={(event) => set('area', event.target.value)} placeholder={t('areaPlaceholder')} aria-invalid={Boolean(errors.area)} />{errors.area && <FieldError text={t(errors.area)} />}</div>
    <div className="form-row"><label htmlFor="severity">{t('severity')}</label><select id="severity" value={form.severity} onChange={(event) => set('severity', event.target.value)}>{SEVERITIES.map((item) => <option key={item} value={item}>{t(item)}</option>)}</select>{errors.severity && <FieldError text={t(errors.severity)} />}</div>
    <div className="form-row"><div className="label-line"><label>{t('approxLocation')} <span className="required">*</span></label>{form.latitude != null && <span className="location-selected"><Check size={13} />{t('locationSelected')}</span>}</div><p className="field-help">{t('locationHelp')}</p><button className="button button-quiet location-button" type="button" onClick={useCurrentLocation} disabled={locating}>{locating ? <><span className="button-loader" />{t('gettingLocation')}</> : <><LocateFixed size={16} />{t('useCurrentLocation')}</>}</button>{locationNotice && <span className="location-notice" role="status">{locationNotice}</span>}<div className="form-map"><ReportMap reports={[]} state="ready" interactive onLocationSelect={(latlng) => { set('latitude', Number(latlng.lat.toFixed(3))); set('longitude', Number(latlng.lng.toFixed(3))); setLocationNotice('') }} selectedPosition={form.latitude != null ? [form.latitude, form.longitude] : null} /></div>{errors.location && <FieldError text={t(errors.location)} />}</div>
    <div className="privacy-note"><ShieldCheck size={17} /><span>{t('privacyNote')}</span></div>{saveError && <div className="form-error" role="alert"><CircleAlert size={17} />{saveError}</div>}<button className="button button-primary submit-button" type="submit" disabled={saving}>{saving ? <><span className="button-loader" />{t('saving')}</> : <><Plus size={17} />{t('submitReport')}</>}</button>
  </form><aside className="form-aside"><div className="aside-icon"><Droplets size={21} /></div><h2>{t('helpNeighbors')}</h2><p>{t('helpNeighborsText')}</p><div className="aside-rule" />{['stepCategory','stepLocation','stepShare'].map((key,index) => <div className="aside-step" key={key}><span>0{index+1}</span><p>{t(key)}</p></div>)}</aside></div></>
}
function FieldError({ text }) { return <span className="field-error" role="alert"><CircleAlert size={13} />{text}</span> }

function ReportDetails({ onConfirmed }) {
  const { reportId } = useParams(); const { t } = useLanguage()
  const [report, setReport] = useState(null); const [state, setState] = useState('loading'); const [error, setError] = useState(''); const [confirming, setConfirming] = useState(false); const [confirmMessage, setConfirmMessage] = useState('')
  const load = useCallback(async () => { setState('loading'); setError(''); try { setReport(await getReportById(reportId)); setState('ready') } catch (err) { setError(err.message || t('loadError')); setState(err.code === 'not_found' ? 'missing' : err.code === 'not_configured' ? 'unconfigured' : 'error') } }, [reportId,t])
  useEffect(() => { load() }, [load])
  const onConfirm = async () => { setConfirming(true); setConfirmMessage(''); try { await confirmReport(reportId); setConfirmMessage(t('confirmed')); await load(); await onConfirmed() } catch (err) { setConfirmMessage(err.message || t('confirmError')) } finally { setConfirming(false) } }
  if (state === 'missing') return <div className="detail-state panel"><Link className="text-link" to="/">← {t('backDashboard')}</Link><div className="state-box state-empty"><span className="state-icon"><CircleAlert size={20} /></span><h3>{t('reportNotFound')}</h3><p>{t('noReportsHelp')}</p><Link className="button button-quiet" to="/"><ArrowRight size={15} />{t('backDashboard')}</Link></div></div>
  if (state !== 'ready') return <div className="detail-state panel"><Link className="text-link" to="/">← {t('backDashboard')}</Link><ReportList reports={[]} state={state === 'loading' ? 'loading' : state === 'unconfigured' ? 'unconfigured' : 'error'} error={error} onRetry={load} /></div>
  return <><div className="detail-back"><Link className="text-link" to="/">← {t('backDashboard')}</Link><span>{formatDate(report.created_at,t('locale'))}</span></div><article className="detail-layout"><div className="detail-main panel"><div className="detail-category"><span className={`report-symbol mark-${report.category}`}><CategoryIcon category={report.category} /></span><div><span className="eyebrow">{t('communityReport')}</span><h1>{t(report.category)}</h1></div></div><div className="detail-location"><MapPin size={16} />{report.area}<span className="middot">·</span><span className={`status status-${report.status}`}>{t(report.status)}</span><span className={`severity severity-${report.severity}`}>{t(report.severity)} {t('severity')}</span></div><p className="detail-description">{report.description}</p><div className="detail-map"><ReportMap reports={[report]} state="ready" interactive={false} /></div><div className="detail-coordinates"><MapPin size={14} />{t('approximateLocation')}: {Number(report.latitude).toFixed(4)}, {Number(report.longitude).toFixed(4)}</div></div><aside className="detail-aside panel"><div className="eyebrow">{t('communitySignal')}</div><div className="confirmation-total">{report.confirmation_count ?? 0}</div><p>{t('neighborsConfirmed')}</p><div className="aside-rule" /><p className="confirmation-disclaimer">{t('confirmationDisclaimer')}</p><button className="button button-primary confirm-button" onClick={onConfirm} disabled={confirming}>{confirming ? <><span className="button-loader" />{t('confirming')}</> : <><Check size={16} />{t('confirmIssue')}</>}</button>{confirmMessage && <div className={`confirm-message ${confirmMessage === t('confirmed') ? 'message-success' : ''}`} role="status">{confirmMessage}</div>}</aside></article></>
}
function NotFound() { const { t } = useLanguage(); return <div className="state-box state-empty"><h1>{t('pageNotFound')}</h1><Link className="button button-primary" to="/">{t('backDashboard')}</Link></div> }
export default function App() { return <BrowserRouter><LanguageProvider><AppShell /></LanguageProvider></BrowserRouter> }
