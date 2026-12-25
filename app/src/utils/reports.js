export const CATEGORIES = { water_shortage: 'Water shortage', pipeline_leak: 'Pipeline leak', urban_flooding: 'Urban flooding', water_accessibility: 'Water accessibility', other: 'Other water/rain issue' }
export const CATEGORY_KEYS = Object.keys(CATEGORIES)
export const SEVERITIES = ['low', 'medium', 'high']
export const STATUSES = ['open', 'investigating', 'resolved']
const KARACHI_BOUNDS = { minLat: 24.7, maxLat: 25.2, minLng: 66.8, maxLng: 67.4 }
export function validateReport(input) {
  const errors = {}
  if (!CATEGORY_KEYS.includes(input.category)) errors.category = 'categoryRequired'
  const description = String(input.description || '').trim()
  if (description.length < 10) errors.description = 'descriptionShort'
  else if (description.length > 1000) errors.description = 'descriptionLong'
  const area = String(input.area || '').trim()
  if (area.length < 2) errors.area = 'areaRequired'
  else if (area.length > 100) errors.area = 'areaLong'
  const latitude = Number(input.latitude); const longitude = Number(input.longitude)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < KARACHI_BOUNDS.minLat || latitude > KARACHI_BOUNDS.maxLat || longitude < KARACHI_BOUNDS.minLng || longitude > KARACHI_BOUNDS.maxLng) errors.location = 'locationRequired'
  if (!SEVERITIES.includes(input.severity || 'medium')) errors.severity = 'severityInvalid'
  return errors
}
export function formatDate(value, locale = 'en-PK') { if (!value) return ''; const date = new Date(value); return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(date) }
