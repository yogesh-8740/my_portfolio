-- =====================================================
-- Portfolio Database Schema
-- Owner: Yogesh Kumar
-- =====================================================

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- -----------------------------------------------------
-- Table: about
-- -----------------------------------------------------
DROP TABLE IF EXISTS about;
CREATE TABLE about (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    objective TEXT NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    github VARCHAR(150),
    linkedin VARCHAR(150),
    education_json JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO about
(full_name, objective, email, phone, github, linkedin, education_json)
VALUES
(
    'Yogesh Kumar',
    'Computer Science Engineering student with hands-on experience in Java, Spring Boot, React.js, and MySQL, passionate about building scalable, efficient, and user-centric software solutions. Adept at delivering end-to-end projects spanning AI-powered applications, full-stack development, and database-driven systems.',
    'yogeshkumar87409920@gmail.com',
    '+91 8740818360',
    'https://github.com/yogesh-kumar2004',
    'https://linkedin.com/in/yogesh-8740',
    '[
        {"institute":"Chandigarh University, Gharuan","degree":"Bachelor of Engineering in Computer Science and Engineering","duration":"Aug 2023 - May 2027 (Expected)","score":"CGPA: 7.83"},
        {"institute":"BSVP School, Bharatpur (RBSE)","degree":"Intermediate","duration":"2021 - 2022","score":"86.20%"},
        {"institute":"BSVP School, Bharatpur (RBSE)","degree":"Matriculation","duration":"2019 - 2020","score":"85.33%"}
    ]'
);

-- -----------------------------------------------------
-- Table: skills
-- -----------------------------------------------------
DROP TABLE IF EXISTS skills;
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    proficiency INT NOT NULL CHECK (proficiency BETWEEN 0 AND 100)
);

INSERT INTO skills (name, category, proficiency) VALUES
('Java', 'Languages', 90),
('C++', 'Languages', 75),
('Spring Boot', 'Frameworks', 85),
('Spring MVC', 'Frameworks', 80),
('Spring Security', 'Frameworks', 75),
('Hibernate', 'Frameworks', 75),
('HTML5', 'Web Technologies', 90),
('CSS3', 'Web Technologies', 85),
('React.js', 'Web Technologies', 85),
('MySQL', 'Databases', 85),
('PostgreSQL', 'Databases', 70),
('Firebase', 'Databases', 75),
('Git & GitHub', 'Tools', 85),
('VS Code', 'Tools', 90),
('API Integration', 'Tools', 80),
('REST API', 'Core Concepts', 85),
('System Design', 'Core Concepts', 70),
('Microservices', 'Core Concepts', 65),
('Object-Oriented Programming', 'Core Concepts', 90);

-- -----------------------------------------------------
-- Table: projects
-- -----------------------------------------------------
DROP TABLE IF EXISTS projects;
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    technologies VARCHAR(255) NOT NULL,
    image_url VARCHAR(255) DEFAULT '/images/project-placeholder.svg',
    github_link VARCHAR(255),
    live_link VARCHAR(255) DEFAULT NULL,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, technologies, image_url, github_link, live_link, duration) VALUES
(
    'Cal-AI (AI-Powered Calorie Tracker)',
    'Architected an end-to-end AI-powered food recognition system by integrating third-party Vision AI APIs, achieving real-time calorie estimation with 90%+ accuracy. Designed a RESTful Spring Boot backend with a MySQL persistence layer, implementing secure user authentication and meal history tracking to support concurrent multi-user sessions.',
    'React.js, Spring Boot, MySQL, REST APIs',
    '/images/calai.png',
    'https://github.com/yogesh-kumar2004/cal-ai',
    NULL,
    'May 2026'
),
(
    'Hybrid NFC-Based Smart Attendance System',
    'Developed an Android application and Web Dashboard for automated student attendance with offline storage and cloud sync. Implemented a low-cost NFC-based solution to ensure reliable attendance tracking in areas with limited internet connectivity.',
    'MIT App Inventor, React.js, Firebase',
    '/images/nfc-attendance.png',
    'https://github.com/yogesh-kumar2004/nfc-attendance',
    NULL,
    'Sep 2025 - Nov 2025'
),
(
    'NLP for Cancer Research',
    'Conducted an in-depth review of NLP applications in oncology including EHR analysis, clinical trial matching, and drug discovery. Analyzed transformer-based models BioBERT and evaluated their effectiveness in extracting medical insights.',
    'Java, NLP, BioBERT',
    '/images/nlp-cancer.png',
    'https://github.com/yogesh-kumar2004/nlp-cancer-research',
    NULL,
    'Jun 2024 - Dec 2024'
),
(
    'Chess Game Development',
    'Engineered a fully functional Chess engine in Java applying Object-Oriented Programming principles, implementing complete rule sets for all 6 piece types including special moves (castling, en passant, pawn promotion). Implemented game-state management, turn validation, and check/checkmate detection algorithms ensuring 100% rule compliance across all standard chess scenarios.',
    'Java, OOP, Data Structures',
    '/images/chess.png',
    'https://github.com/yogesh-kumar2004/chess-game',
    NULL,
    'Jan 2024 - May 2024'
);

-- -----------------------------------------------------
-- Table: certificates
-- -----------------------------------------------------
DROP TABLE IF EXISTS certificates;
CREATE TABLE certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    issuer VARCHAR(150) NOT NULL,
    description VARCHAR(255) DEFAULT NULL
);

INSERT INTO certificates (title, issuer, description) VALUES
('Mastering DSA', 'Infosys In-House Training', 'In-house training on Data Structures and Algorithms'),
('Top 100 Teams - Tekathon 4.0', 'SIH Internal Hackathon 2025', 'Ranked among top 100 teams in internal hackathon'),
('Internet of Things - Elite + Silver (Top 5%)', 'IIT Kharagpur (NPTEL)', 'Elite + Silver certification, ranked in top 5%'),
('Yuva AI for All', 'Govt. of India Program (NIELIT)', 'Government AI awareness and training program'),
('Participation Certificate', 'CIT Internship Studio', 'Participation in internship studio program'),
('Participation Certificate', 'All India NCAT by Naukari Campus', 'Participation in national level coding/aptitude test');

-- -----------------------------------------------------
-- Table: contact_messages
-- -----------------------------------------------------
DROP TABLE IF EXISTS contact_messages;
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
