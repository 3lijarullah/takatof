import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import { LANDS, RECOMMENDED_LAND_ID } from '../data/lands'
import { DEVELOPERS, RECOMMENDED_DEVELOPER_ID } from '../data/developers'
import { JOURNEY_STAGES } from '../data/journey'

const JourneyContext = createContext(null)

/**
 * حالة رحلة العرض التجريبي.
 * كل شيء في الذاكرة — لا Backend ولا تخزين. القيم الافتراضية تجعل أي شاشة
 * قابلة للفتح مباشرة عبر الرابط دون أن تنكسر.
 */
/**
 * عند فتح شاشة مباشرة عبر الرابط، نستنتج ما أُنجز قبلها حتى تبدو الرحلة متماسكة
 * بدل أن تظهر كأنها لم تبدأ.
 */
const seedFromPath = () => {
  const p = typeof window === 'undefined' ? '/' : window.location.pathname
  const at = (n) => (['/app/group', '/app/land', '/app/developer', '/app/project', '/app/review', '/app/financing', '/app/complete', '/app/my-project'].indexOf(p) >= n)
  return {
    group: at(1),
    land: at(2) ? RECOMMENDED_LAND_ID : null,
    developer: at(3) ? RECOMMENDED_DEVELOPER_ID : null,
    project: at(5),
    financing: at(6),
  }
}

export function JourneyProvider({ children }) {
  const [seed] = useState(seedFromPath)
  const [groupApproved, setGroupApproved] = useState(seed.group)
  const [landId, setLandId] = useState(seed.land)
  const [developerId, setDeveloperId] = useState(seed.developer)
  const [projectApproved, setProjectApproved] = useState(seed.project)
  const [financingConfirmed, setFinancingConfirmed] = useState(seed.financing)

  const land = useMemo(
    () => LANDS.find((l) => l.id === landId) ?? LANDS.find((l) => l.id === RECOMMENDED_LAND_ID),
    [landId],
  )
  const developer = useMemo(
    () =>
      DEVELOPERS.find((d) => d.id === developerId) ??
      DEVELOPERS.find((d) => d.id === RECOMMENDED_DEVELOPER_ID),
    [developerId],
  )

  /** المرحلة الحالية = أول مرحلة غير مكتملة. */
  const completed = useMemo(() => {
    const done = { eligibility: true }
    done.group = groupApproved
    done.land = groupApproved && !!landId
    done.developer = done.land && !!developerId
    done.project = done.developer && projectApproved
    done.financing = done.project && financingConfirmed
    return done
  }, [groupApproved, landId, developerId, projectApproved, financingConfirmed])

  const currentIndex = useMemo(() => {
    const i = JOURNEY_STAGES.findIndex((s) => !completed[s.id])
    return i === -1 ? JOURNEY_STAGES.length : i
  }, [completed])

  const completedCount = useMemo(
    () => JOURNEY_STAGES.filter((s) => completed[s.id]).length,
    [completed],
  )

  const reset = useCallback(() => {
    setGroupApproved(false)
    setLandId(null)
    setDeveloperId(null)
    setProjectApproved(false)
    setFinancingConfirmed(false)
  }, [])

  const value = {
    groupApproved,
    approveGroup: () => setGroupApproved(true),
    landId,
    land,
    selectLand: setLandId,
    developerId,
    developer,
    selectDeveloper: setDeveloperId,
    projectApproved,
    approveProject: () => setProjectApproved(true),
    financingConfirmed,
    confirmFinancing: () => setFinancingConfirmed(true),
    completed,
    currentIndex,
    completedCount,
    totalStages: JOURNEY_STAGES.length,
    reset,
  }

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
}

export function useJourney() {
  const ctx = useContext(JourneyContext)
  if (!ctx) throw new Error('useJourney must be used inside JourneyProvider')
  return ctx
}
