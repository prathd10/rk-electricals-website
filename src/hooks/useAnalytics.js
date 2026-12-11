import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { getConsent, onConsentChange } from '../lib/consent'

const TABLE = 'analytics_views'
const EVENTS_TABLE = 'analytics_events'

// Lead actions we count: call button, WhatsApp button, enquiry form
export const EVENT_LABELS = {
  call_click: 'Call clicks',
  whatsapp_click: 'WhatsApp clicks',
  form_submit: 'Form enquiries',
}

// Supabase returns at most 1,000 rows per request, so read the table page by page
const PAGE_SIZE = 1000
async function selectAll(table, columns) {
  const rows = []
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from(table)
      .select(columns)
      .order('id')
      .range(from, from + PAGE_SIZE - 1)
    if (error) return { data: null, error }
    rows.push(...data)
    if (data.length < PAGE_SIZE) return { data: rows, error: null }
  }
}

function getVisitorId() {
  let visitorId = localStorage.getItem('rk_visitor_id')
  if (!visitorId) {
    visitorId = generateUUID()
    localStorage.setItem('rk_visitor_id', visitorId)
  }
  return visitorId
}

// Record a lead action. Does nothing unless the visitor accepted analytics.
export async function trackEvent(event) {
  if (!isSupabaseConfigured || typeof window === 'undefined') return
  if (getConsent() !== 'granted') return
  try {
    await supabase.from(EVENTS_TABLE).insert([
      { visitor_id: getVisitorId(), event, path: window.location.pathname }
    ])
  } catch (err) {
    console.error('Failed to log event:', err)
  }
}

function useConsent() {
  const [consent, setConsentState] = useState(null)
  useEffect(() => {
    setConsentState(getConsent())
    return onConsentChange(() => setConsentState(getConsent()))
  }, [])
  return consent
}

// Helper to generate UUID if crypto.randomUUID isn't available
function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return 'visitor-' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
}

// 1. Hook to track page views on public pages
//    Only runs after the visitor accepts analytics in the cookie banner.
export function useAnalyticsTracker() {
  const location = useLocation()
  const consent = useConsent()

  useEffect(() => {
    if (consent !== 'granted' || !isSupabaseConfigured) return

    const trackView = async () => {
      try {
        await supabase.from(TABLE).insert([
          {
            visitor_id: getVisitorId(),
            path: location.pathname,
          }
        ])
      } catch (err) {
        console.error('Failed to log page view:', err)
      }
    }

    trackView()
  }, [location.pathname, consent])

  // Count clicks on any call or WhatsApp link, wherever it is on the page
  useEffect(() => {
    if (consent !== 'granted') return
    const onClick = (e) => {
      const link = e.target.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      if (href.startsWith('tel:')) trackEvent('call_click')
      else if (/wa\.me|whatsapp\.com/.test(href)) trackEvent('whatsapp_click')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [consent])
}

// 2. Hook to fetch analytics statistics for the admin dashboard
export function useAnalytics() {
  return useQuery({
    queryKey: [TABLE],
    queryFn: async () => {
      if (!isSupabaseConfigured) {
        // Return dummy data for demo mode
        return {
          totalViews: 1420,
          uniqueVisitors: 320,
          viewsByPath: [
            { path: '/', count: 850 },
            { path: '/amc', count: 240 },
            { path: '/designers', count: 180 },
            { path: '/about', count: 100 },
            { path: '/contact', count: 50 },
          ],
          eventTotals: { call_click: 42, whatsapp_click: 65, form_submit: 18 },
          leadPages: [
            { path: '/', count: 50 },
            { path: '/electrician-borivali-west', count: 31 },
            { path: '/blogs/why-mcb-keeps-tripping-troubleshooting-guide', count: 12 },
          ],
          eventsReady: true,
        }
      }

      const { data, error } = await selectAll(TABLE, 'visitor_id, path')

      if (error) throw error

      // Lead actions. If the analytics_events table has not been created yet,
      // show the page-view stats anyway and flag it on the dashboard.
      const events = await selectAll(EVENTS_TABLE, 'event, path')
      const eventRows = events.error ? [] : events.data
      const eventTotals = { call_click: 0, whatsapp_click: 0, form_submit: 0 }
      const leadPageCounts = {}
      for (const e of eventRows) {
        if (e.event in eventTotals) eventTotals[e.event] += 1
        leadPageCounts[e.path] = (leadPageCounts[e.path] || 0) + 1
      }
      const leadPages = Object.entries(leadPageCounts)
        .map(([path, count]) => ({ path, count }))
        .sort((a, b) => b.count - a.count)

      const totalViews = data.length
      const uniqueVisitors = new Set(data.map(v => v.visitor_id)).size

      // Count by path
      const pathCounts = data.reduce((acc, curr) => {
        acc[curr.path] = (acc[curr.path] || 0) + 1
        return acc
      }, {})

      const viewsByPath = Object.entries(pathCounts)
        .map(([path, count]) => ({ path, count }))
        .sort((a, b) => b.count - a.count)

      return {
        totalViews,
        uniqueVisitors,
        viewsByPath,
        eventTotals,
        leadPages,
        eventsReady: !events.error,
      }
    }
  })
}
