import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ChevronLeft } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  content: string;
  created_at: string;
}

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${apiUrl}/api/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);

  if (!post) return <div className="loading">로딩 중...</div>;

  return (
    <div className="post-detail">
      <Link to="/" className="back-link">
        <ChevronLeft size={20} />
        목록으로 돌아가기
      </Link>
      <article>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>작성일: {new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <div className="post-content">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>

      <div className="footer-info">
        <p>StudyHub는 여러분의 성장을 응원합니다.</p>
      </div>
    </div>
  );
};

export default PostDetail;
