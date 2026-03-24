import { useState, useEffect, useCallback } from 'react'
import { getGapReport } from '../api/gapApi'

// Usage: const { report, loading, error, refetch } = useGapReport()

export default function useGapReport() {
  const [report, setReport]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  const fetch = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getGapReport()
      setReport(res.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load gap report')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetch() }, [fetch])

  // Computed values derived from the report
  const readinessScore  = report?.readiness_score  ?? 0
  const metSkills       = report?.met_skills        ?? []
  const gapSkills       = report?.gap_skills        ?? []
  const missingSkills   = report?.missing_skills    ?? []
  const roadmap         = report?.roadmap           ?? []
  const totalSkills     = report?.total_skills      ?? 0
  const metCount        = report?.met_count         ?? 0
  const missingCount    = report?.missing_count     ?? 0
  const gapCount        = report?.gap_count         ?? 0
  const allGaps         = [...missingSkills, ...gapSkills]
  const isPlacementReady = readinessScore >= 80

  return {
    // Raw data
    report,
    loading,
    error,
    refetch: fetch,

    // Computed
    readinessScore,
    metSkills,
    gapSkills,
    missingSkills,
    roadmap,
    totalSkills,
    metCount,
    missingCount,
    gapCount,
    allGaps,
    isPlacementReady,
  }
}