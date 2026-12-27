import { query } from '../src/config/db.js';

async function setup() {
  console.log('[Setup] Creating feedbacks table if not exists...');
  await query(`
    CREATE TABLE IF NOT EXISTS feedbacks (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
      user_name VARCHAR(255),
      user_email VARCHAR(255),
      rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
      category VARCHAR(100) DEFAULT 'General Experience',
      message TEXT NOT NULL,
      metadata JSONB DEFAULT '{}',
      status VARCHAR(50) DEFAULT 'new',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('[Setup] Feedbacks table verified/created successfully!');

  // Seed sample initial feedback so admin page has data immediately visible
  const sampleCheck = await query('SELECT COUNT(*) FROM feedbacks');
  if (parseInt(sampleCheck.rows[0].count, 10) === 0) {
    console.log('[Setup] Seeding initial sample candidate feedbacks...');
    await query(`
      INSERT INTO feedbacks (id, user_name, user_email, rating, category, message, status)
      VALUES 
        ('fb-001', 'Rahul Verma', 'rahul.v@nitc.ac.in', 5, 'Coding Round & Real Compiler', 'The real C++ compiler and memory test case checks are incredible. Solved Coin Change and got instant asymptotic complexity breakdown!', 'reviewed'),
        ('fb-002', 'Priya Sharma', 'priya.s@vit.ac.in', 4, 'Simulation Realism & Company Patterns', 'Simulated Accenture multi-round assessment perfectly matched the off-campus drive format we had last week.', 'reviewed'),
        ('fb-003', 'Aditya Nair', 'aditya.nair@iitb.ac.in', 5, 'Technical & HR Interview Questions', 'The dynamic question generation from my uploaded resume blew me away. It asked specific questions about my Redis caching architecture!', 'new');
    `);
    console.log('[Setup] Sample feedbacks seeded!');
  }

  process.exit(0);
}

setup().catch(err => {
  console.error('[Setup Error]:', err);
  process.exit(1);
});
