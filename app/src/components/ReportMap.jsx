import { useMemo } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, useMapEvents } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { formatDate } from '../utils/reports.js'

const KARACHI_CENTER = [24.8607, 67.0011]
const CATEGORY_COLORS = { water_shortage: '#22d3ee', pipeline_leak: '#60a5fa', urban_flooding: '#fbbf24', water_accessibility: '#34d399', other: '#a8b4c7' }
function ClickToSelect({ onLocationSelect, interactive }) { useMapEvents({ click(event) { if (interactive && onLocationSelect) onLocationSelect(event.latlng) } }); return null }
function MapLegend() { const { t } = useLanguage(); return <div className="map-legend"><span><i />{t('reportedLocations')}</span><span>© OpenStreetMap contributors</span></div> }
export function ReportMap({ reports = [], state = 'ready', interactive = true, onLocationSelect, selectedPosition }) {
  const { t } = useLanguage()
  const positions = useMemo(() => reports.filter((report) => Number.isFinite(Number(report.latitude)) && Number.isFinite(Number(report.longitude))), [reports])
  if (state === 'loading' && !reports.length) return <div className="map-placeholder"><span className="loader" />{t('loadingReports')}</div>
  if (state === 'unconfigured' && !interactive) return <div className="map-placeholder"><span className="map-placeholder-icon">⌖</span><span>{t('connectDatabase')}</span></div>
  return <div className={`map-frame ${interactive ? 'map-clickable' : ''}`}><MapContainer center={KARACHI_CENTER} zoom={11} scrollWheelZoom={interactive} zoomControl attributionControl={false}><TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" /><ClickToSelect onLocationSelect={onLocationSelect} interactive={interactive} />{positions.map((report) => <CircleMarker key={report.id} center={[Number(report.latitude), Number(report.longitude)]} radius={8} pathOptions={{ color: '#071521', weight: 2, fillColor: CATEGORY_COLORS[report.category] || '#22d3ee', fillOpacity: 1 }}><Popup><div className="map-popup"><strong>{t(report.category)}</strong><span>{report.area}</span><p>{report.description}</p><small>{report.confirmation_count ?? 0} {t('confirmations')}</small><Link to={`/reports/${report.id}`}>{t('openReport')} →</Link></div></Popup></CircleMarker>)}{selectedPosition && <CircleMarker center={selectedPosition} radius={9} pathOptions={{ color: '#f8fafc', weight: 3, fillColor: '#22d3ee', fillOpacity: 1 }} />}</MapContainer>{!interactive && positions.length > 0 && <div className="map-marker-label">{positions.length} {t('reports')}</div>}{interactive && onLocationSelect && <div className="map-click-hint">{selectedPosition ? t('locationSelected') : t('locationHelp')}</div>}<MapLegend />{positions.length > 0 && <div className="map-report-links" aria-label={t('visibleReports')}>{positions.map((report) => <Link key={report.id} to={`/reports/${report.id}`} className="map-report-link">{t(report.category)} · {report.area} · {formatDate(report.created_at,t('locale'))}</Link>)}</div>}</div>
}
