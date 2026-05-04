import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

interface Post {
  id: number;
  title: string;
  content: string;
  created_at: string;
}

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const subjectId = searchParams.get('subject_id') || '';
    const gradeId = searchParams.get('grade_id') || '';
    
    fetch(`${apiUrl}/api/posts?subject_id=${subjectId}&grade_id=${gradeId}`)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, [searchParams]);

  return (
    <div className="home-page">
      <header className="content-header">
        <h1>공부 팁 & 개념 정리</h1>
        <p>나에게 딱 맞는 학습 자료를 찾아보세요.</p>
      </header>
      
      <div className="post-grid">
        {posts.length > 0 ? (
          posts.map(post => (
            <Link to={`/post/${post.id}`} key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.content.substring(0, 100)}...</p>
              <span className="date">{new Date(post.created_at).toLocaleDateString()}</span>
            </Link>
          ))
        ) : (
          <p className="no-posts">해당 카테고리에 등록된 게시물이 없습니다.</p>
        )}
      </div>

      <div className="footer-info">
        <p>© 2026 StudyHub. 모든 학습 자료는 자유롭게 이용 가능합니다.</p>
      </div>
    </div>
  );
};

export default Home;
