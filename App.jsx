import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './components/ui/Toast'
import RoleGuard from './routes/RoleGuard'

// Public pages
import Landing from './pages/public/Landing'
import Login from './pages/public/Login'
import Signup from './pages/public/Signup'
import ForgotPassword from './pages/public/ForgotPassword'
import CompleteProfile from './pages/public/CompleteProfile'
import NotFound from './pages/public/NotFound'

// Universal Core pages ("Ek Hi Chhat")
import ExploreTasks from './pages/tasks/ExploreTasks'
import PostTask from './pages/tasks/PostTask'
import TaskDetail from './pages/tasks/TaskDetail'
import Dashboard from './pages/dashboard/Dashboard'
import Profile from './pages/profile/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            <Route path="/explore" element={<ExploreTasks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/complete-profile" element={<CompleteProfile />} />

            {/* Universal Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <RoleGuard>
                  <Dashboard />
                </RoleGuard>
              }
            />
            <Route
              path="/tasks/new"
              element={
                <RoleGuard>
                  <PostTask />
                </RoleGuard>
              }
            />
            <Route path="/tasks/:id" element={<TaskDetail />} />
            <Route
              path="/profile"
              element={
                <RoleGuard>
                  <Profile />
                </RoleGuard>
              }
            />
            <Route path="/u/:id" element={<Profile />} />

            {/* Legacy URL redirects to unified pages */}
            <Route path="/volunteer/login" element={<Navigate to="/login" replace />} />
            <Route path="/volunteer/signup" element={<Navigate to="/signup" replace />} />
            <Route path="/volunteer/dashboard" element={<Navigate to="/dashboard" replace />} />
            <Route path="/user/dashboard" element={<Navigate to="/dashboard" replace />} />
            <Route path="/volunteer/browse" element={<Navigate to="/explore" replace />} />
            <Route path="/volunteer/work" element={<Navigate to="/dashboard" replace />} />
            <Route path="/user/tasks" element={<Navigate to="/dashboard" replace />} />
            <Route path="/user/tasks/new" element={<Navigate to="/tasks/new" replace />} />

            {/* 404 Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
