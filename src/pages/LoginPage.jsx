// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import axios from 'axios'; // 1. axios를 import 합니다.

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // 2. 에러 메시지를 관리할 변수 추가

  // 3. handleLogin 함수를 async/await를 사용하는 비동기 함수로 변경
  const handleLogin = async () => {
    setError(''); // 기존 에러 메시지 초기화

    try {
      // 4. axios를 사용해 백엔드 API에 POST 요청을 보냅니다.
      // Django 서버 URL: http://127.0.0.1:8000
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        email: email,
        password: password,
      });

      // 5. 로그인 성공!
      console.log('로그인 성공:', response.data);
      alert('로그인에 성공했습니다!');

      // [중요] 발급받은 토큰을 저장합니다.
      // localStorage는 브라우저에 데이터를 저장하는 가장 간단한 방법입니다.
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      // (나중에는 로그인 성공 시 메인 페이지로 이동시키는 로직이 필요합니다.)

    } catch (err) {
      // 6. 로그인 실패
      console.error('로그인 실패:', err);
      if (err.response && err.response.status === 401) {
        setError('이메일 또는 비밀번호가 일치하지 않습니다.');
      } else {
        setError('로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      }
    }
  };

  return (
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
      
      {/* 7. 에러 메시지가 있을 경우 화면에 표시 */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default LoginPage;