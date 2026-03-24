import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './Components/ProtectedRoute'
import AdminRoute from './Components/AdminRoute'
import Login from './Pages/Login'
import Register from './Pages/Register'
import GoalSelection from './Pages/GoalSelection'
import Profile from './Pages/Profile'
import SkillRating from './Pages/SkillRating'
import Dashboard from './Pages/Dashboard'
import Roadmap from './Pages/Roadmap'
import MicroLearning from './Pages/MicroLearning'
import LessonView from './Pages/LessonView'
import AdminPanel from './Pages/AdminPanel'
import LandingPage from './Pages/LandingPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/goals" element={<ProtectedRoute><GoalSelection /></ProtectedRoute>} />
          <Route path="/skills" element={<ProtectedRoute><SkillRating /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/roadmap" element={<AdminRoute><Roadmap /></AdminRoute>} />
          <Route path="/learn" element={<ProtectedRoute><MicroLearning /></ProtectedRoute>} />
          <Route path="/lesson/:lessonId" element={<ProtectedRoute><LessonView /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}