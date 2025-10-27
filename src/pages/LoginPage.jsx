// src/pages/LoginPage.jsx

// 1. useNavigate가 import 되어 있는지 확인
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); // 2. 이 줄을 추가해야 합니다!

  // 페이지가 뜰 때 입력창을 비우는 코드 (이전 단계에서 추가함)
  useEffect(() => {
    setEmail('');
    setPassword('');
    setError('');
  }, []);

  const handleLogin = async () => {
    setError(''); 

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        email: email,
        password: password,
      });

      console.log('로그인 성공:', response.data);
      
      // 3. alert()를 삭제하거나 주석 처리합니다.
      // alert('로그인에 성공했습니다!'); 

      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      // 4. (핵심) 이 코드를 추가해야 합니다!
      navigate('/'); // 로그인 성공 시 메인 페이지('/')로 이동

    } catch (err) {
      console.error('로그인 실패:', err);
      if (err.response && err.response.status === 401) {
        setError('이메일 또는 비밀번호가 일치하지 않습니다.');
      } else {
        setError('로그인 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    // ... return 부분은 수정할 필요 없습니다 ...
    <div>
      <h2>로그인</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="이메일"
      />
      <br />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="비밀번호"
      />
      <br />
      <button onClick={handleLogin}>로그인</button>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>
        계정이 없으신가요? <Link to="/signup">회원가입</Link>
      </p>
    </div>
  );
}

export default LoginPage;