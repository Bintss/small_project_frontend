// src/pages/HomePage.jsx (전체 덮어쓰기)
import React, { useState, useEffect } from 'react'; // 1. useState, useEffect import
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; // 2. axios import

function HomePage() {
  const navigate = useNavigate();
  // 3. 체육관 목록을 저장할 state 변수 생성
  const [gyms, setGyms] = useState([]); 
  // 4. 로딩 또는 에러 상태를 관리할 변수 생성
  const [error, setError] = useState('');

  // 5. useEffect: 이 페이지가 처음 로드될 때 '한 번만' 실행됩니다.
  useEffect(() => {
    // API를 호출하는 비동기 함수 정의
    const fetchGyms = async () => {
      try {
        // 백엔드 API에 GET 요청
        const response = await axios.get('http://127.0.0.1:8000/api/gyms/');
        
        // 6. 성공 시, 받아온 체육관 목록(response.data)을 state에 저장
        setGyms(response.data);
      } catch (err) {
        console.error('체육관 목록을 불러오는 데 실패했습니다:', err);
        setError('체육관 목록을 불러올 수 없습니다.');
        // (참고: 만약 401 Unauthorized 에러가 뜬다면, 
        //  CORS 설정이 POST만 허용하고 GET은 허용하지 않는 경우일 수 있습니다.)
      }
    };

    fetchGyms(); // 함수 실행
  }, []); // 7. [] (빈 배열)은 "최초 1회만 실행"하라는 의미

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  };

  return (
    <div>
      <h2>메인 페이지</h2>
      <p>로그인에 성공했습니다! 환영합니다.</p>
      <button onClick={handleLogout}>로그아웃</button>

      <hr /> {/* 구분선 */}

      <h3>등록된 체육관 목록</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {/* 2. <li> 내부를 <Link> 컴포넌트로 감쌉니다. */}
        {gyms.map(gym => (
          <li key={gym.id}> 
            <Link to={`/gyms/${gym.id}`}> {/* 3. 클릭 시 /gyms/1, /gyms/2 등으로 이동 */}
              <strong>{gym.name}</strong> ({gym.address})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;