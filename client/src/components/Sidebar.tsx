import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

interface Category {
  id: number;
  name: string;
}

const Sidebar = () => {
  const [subjects, setSubjects] = useState<Category[]>([]);
  const [grades, setGrades] = useState<Category[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${apiUrl}/api/subjects`)
      .then(res => res.json())
      .then(data => setSubjects(data));
    
    fetch(`${apiUrl}/api/grades`)
      .then(res => res.json())
      .then(data => setGrades(data));
  }, []);

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <aside className="sidebar">
      <div className="filter-group">
        <h3>학년</h3>
        <ul>
          <li className={!searchParams.get('grade_id') ? 'active' : ''} onClick={() => handleFilterChange('grade_id', '')}>전체</li>
          {grades.map(grade => (
            <li 
              key={grade.id} 
              className={searchParams.get('grade_id') === grade.id.toString() ? 'active' : ''}
              onClick={() => handleFilterChange('grade_id', grade.id.toString())}
            >
              {grade.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="filter-group">
        <h3>과목</h3>
        <ul>
          <li className={!searchParams.get('subject_id') ? 'active' : ''} onClick={() => handleFilterChange('subject_id', '')}>전체</li>
          {subjects.map(subject => (
            <li 
              key={subject.id} 
              className={searchParams.get('subject_id') === subject.id.toString() ? 'active' : ''}
              onClick={() => handleFilterChange('subject_id', subject.id.toString())}
            >
              {subject.name}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
