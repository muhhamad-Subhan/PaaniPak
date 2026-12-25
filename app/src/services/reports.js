import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js'
import { validateReport } from '../utils/reports.js'

function requireSupabase() {
  if (!isSupabaseConfigured) { const error = new Error('Supabase is not configured yet. Add the project URL and publishable key to app/.env.local.'); error.code = 'not_configured'; throw error }
}
export async function ensureAnonymousSession() {
  requireSupabase()
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) throw new Error('Could not restore your anonymous session. Please try again.')
  if (session?.user) return session.user
  const { data, error } = await supabase.auth.signInAnonymously()
  if (error || !data.user) {
    if (error?.code === 'anonymous_provider_disabled' || /anonymous sign.?ins? (are|is) disabled/i.test(error?.message || '')) {
      throw new Error('Supabase anonymous sign-in is disabled. In your Supabase project, open Authentication settings and enable Allow anonymous sign-ins, then try again.')
    }
    if (error?.message) throw new Error(`Could not start an anonymous session: ${error.message}`)
    throw new Error('Could not start an anonymous session. Please check your Supabase settings and try again.')
  }
  return data.user
}
async function addConfirmationCounts(reports) {
  if (!reports.length) return reports
  const ids = reports.map((report) => report.id)
  const { data, error } = await supabase.from('confirmations').select('report_id').in('report_id', ids)
  if (error) throw new Error('Could not load report confirmation counts.')
  const counts = (data || []).reduce((result, row) => { result[row.report_id] = (result[row.report_id] || 0) + 1; return result }, {})
  return reports.map((report) => ({ ...report, confirmation_count: counts[report.id] || 0 }))
}
export async function getReports(filters = {}) {
  requireSupabase()
  let query = supabase.from('reports').select('id,category,description,area,latitude,longitude,severity,status,created_at').order('created_at', { ascending: false })
  if (filters.category && filters.category !== 'all') query = query.eq('category', filters.category)
  if (filters.status && filters.status !== 'all') query = query.eq('status', filters.status)
  const { data, error } = await query
  if (error) throw new Error('Reports are temporarily unavailable. Please try again.')
  return addConfirmationCounts(data || [])
}
export async function getReportById(reportId) {
  requireSupabase()
  const { data, error } = await supabase.from('reports').select('id,category,description,area,latitude,longitude,severity,status,created_at').eq('id', reportId).maybeSingle()
  if (error) throw new Error('Could not load this report.')
  if (!data) { const missing = new Error('This report could not be found.'); missing.code = 'not_found'; throw missing }
  const [report] = await addConfirmationCounts([data]); return report
}
export async function createReport(input) {
  requireSupabase()
  const fieldErrors = validateReport(input)
  if (Object.values(fieldErrors).some(Boolean)) { const invalid = new Error('Please check the report details and try again.'); invalid.code = 'validation'; throw invalid }
  const user = await ensureAnonymousSession()
  const payload = { reporter_id: user.id, category: input.category, description: input.description.trim(), area: input.area.trim(), latitude: Number(input.latitude), longitude: Number(input.longitude), severity: input.severity || 'medium' }
  const { data, error } = await supabase.from('reports').insert(payload).select('id,category,description,area,latitude,longitude,severity,status,created_at').single()
  if (error) throw new Error('Could not save this report. Your form is still here so you can retry.')
  return { ...data, confirmation_count: 0 }
}
export async function confirmReport(reportId) {
  requireSupabase()
  const user = await ensureAnonymousSession()
  const { error } = await supabase.from('confirmations').insert({ report_id: reportId, user_id: user.id })
  if (error?.code === '23505') throw new Error('You already confirmed this report.')
  if (error) throw new Error('Could not confirm this report. Please try again.')
}
