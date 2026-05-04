import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db: Database | null = null;

export async function getDb() {
  if (db) return db;

  db = await open({
    filename: path.join(__dirname, '../data/database.sqlite'),
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS grades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      subject_id INTEGER,
      grade_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (subject_id) REFERENCES subjects (id),
      FOREIGN KEY (grade_id) REFERENCES grades (id)
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT,
      file_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 초기 데이터 삽입 (있을 경우만)
  const subjectCount = await db.get('SELECT COUNT(*) as count FROM subjects');
  if (subjectCount.count === 0) {
    const defaultSubjects = ['국어', '수학', '영어', '탐구'];
    for (const sub of defaultSubjects) {
      await db.run('INSERT INTO subjects (name) VALUES (?)', sub);
    }
  }

  const gradeCount = await db.get('SELECT COUNT(*) as count FROM grades');
  if (gradeCount.count === 0) {
    const defaultGrades = ['중3', '고1', '고2', '고3'];
    for (const grade of defaultGrades) {
      await db.run('INSERT INTO grades (name) VALUES (?)', grade);
    }
  }

  const postCount = await db.get('SELECT COUNT(*) as count FROM posts');
  if (postCount.count === 0) {
    const samples = [
      {
        title: '중3 수학 - 삼각비의 기초 핵심 정리',
        content: '# 삼각비\n\n1. **사인(sin)**: 빗변 분의 높이\n2. **코사인(cos)**: 빗변 분의 밑변\n3. **탄젠트(tan)**: 밑변 분의 높이\n\n### 암기 팁\n- 특수각(30°, 45°, 60°)의 값은 반드시 표로 그려서 외우세요!',
        subject_id: 2, grade_id: 1 // 수학, 중3
      },
      {
        title: '고1 국어 - 현대시 분석 매뉴얼',
        content: '# 현대시 분석 매뉴얼\n\n1. **화자 파악**: 누가 말하고 있는가?\n2. **상황 및 정서**: 어떤 상황에서 어떤 기분을 느끼는가?\n3. **표현법**: 비유, 상징, 역설, 반어 등이 쓰였는가?\n\n### 연습 가이드\n- 제목을 먼저 보고 내용을 추측해 보는 습관을 가지세요.',
        subject_id: 1, grade_id: 2 // 국어, 고1
      },
      {
        title: '고2 영어 - 수능 필수 구문: 도치법',
        content: '# 도치법 (Inversion)\n\n부정어구나 장소의 부사구가 문두에 올 때 주어와 동사의 위치가 바뀝니다.\n\n- **예시**: Never have I seen such a beautiful sight.\n- **중요**: 주어와 동사의 수 일치에 주의하세요!',
        subject_id: 3, grade_id: 3 // 영어, 고2
      },
      {
        title: '고1 탐구(통합과학) - 신소재의 개발',
        content: '# 신소재\n\n1. **액정**: 전압에 따라 빛의 투과율이 달라짐\n2. **그래핀**: 전기 전도성과 열 전도성이 매우 뛰어남\n3. **초전도체**: 특정 온도 이하에서 저항이 0이 됨',
        subject_id: 4, grade_id: 2 // 탐구, 고1
      }
    ];

    for (const sample of samples) {
      await db.run(
        'INSERT INTO posts (title, content, subject_id, grade_id) VALUES (?, ?, ?, ?)',
        sample.title, sample.content, sample.subject_id, sample.grade_id
      );
    }
  }

  return db;
}
