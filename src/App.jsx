// src/App.jsx (수정 후)
import { Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import SignupPage from './pages/SignupPage.jsx'
import GymDetailPage from './pages/GymDetailPage.jsx' // 1. 상세 페이지 import

function App() {
  return (
    <div>
      <h1>배드민턴 예약 시스템</h1>
      <Routes>
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } 
        />
        {/* 2. 체육관 상세 페이지를 위한 동적 경로 추가 */}
        {/* 이 경로는 로그인이 필요 없으므로(누구나 볼 수 있으므로) ProtectedRoute로 감싸지 않습니다. */}
        <Route path="/gyms/:id" element={<GymDetailPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </div>
  )
}

export default App