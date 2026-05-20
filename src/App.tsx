import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import MobileShell from './components/MobileShell'
import ActivityView from './views/ActivityView'
import HomeView from './views/HomeView'
import ProfileView from './views/ProfileView'

export default function App() {
  return (
    <BrowserRouter>
      <MobileShell>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/activity" element={<ActivityView />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </MobileShell>
    </BrowserRouter>
  )
}
