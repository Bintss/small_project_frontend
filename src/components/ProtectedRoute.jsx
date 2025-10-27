// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

// 이 컴포넌트가 감싸고 있는 자식 컴포넌트(children)를 받습니다.
function ProtectedRoute({ children }) {

  // 1. localStorage에서 토큰(출입증)을 확인합니다.
  const token = localStorage.getItem('access_token');

  // 2. 토큰이 없으면 (로그인 안 했으면)...
  if (!token) {
    // ...로그인 페이지로 강제 이동시킵니다!
    return <Navigate to="/login" replace />;
  }

  // 3. 토큰이 있으면...
  // ...자식 컴포넌트(예: HomePage)를 그대로 보여줍니다.
  return children;
}

export default ProtectedRoute;