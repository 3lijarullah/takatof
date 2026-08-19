import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { JourneyProvider } from './lib/journeyStore'
import Landing from './screens/Landing'

const AppLayout = lazy(() => import('./components/app/AppLayout'))
const AppHome = lazy(() => import('./screens/AppHome'))
const GroupScreen = lazy(() => import('./screens/GroupScreen'))
const LandScreen = lazy(() => import('./screens/LandScreen'))
const DeveloperScreen = lazy(() => import('./screens/DeveloperScreen'))
const ProjectScreen = lazy(() => import('./screens/ProjectScreen'))
const ReviewScreen = lazy(() => import('./screens/ReviewScreen'))
const FinancingScreen = lazy(() => import('./screens/FinancingScreen'))
const CompleteScreen = lazy(() => import('./screens/CompleteScreen'))
const MyJourney = lazy(() => import('./screens/MyJourney'))
const MyProject = lazy(() => import('./screens/MyProject'))
const Account = lazy(() => import('./screens/Account'))

function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <JourneyProvider>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Landing />} />

            <Route path="/app" element={<AppLayout />}>
              <Route index element={<AppHome />} />
              <Route path="group" element={<GroupScreen />} />
              <Route path="land" element={<LandScreen />} />
              <Route path="developer" element={<DeveloperScreen />} />
              <Route path="project" element={<ProjectScreen />} />
              <Route path="review" element={<ReviewScreen />} />
              <Route path="financing" element={<FinancingScreen />} />
              <Route path="complete" element={<CompleteScreen />} />
              <Route path="journey" element={<MyJourney />} />
              <Route path="my-project" element={<MyProject />} />
              <Route path="account" element={<Account />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </JourneyProvider>
    </BrowserRouter>
  )
}
