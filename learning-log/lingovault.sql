-- ============================================================
-- LingoVault - Day 7, Lingotran LaunchPad Internship
-- Author: Mehek Murthuza
--
-- A small database that stores vocabulary words, learners,
-- and every attempt a learner makes at a word.
--
-- Note: DB Browser for SQLite turns foreign keys ON by default
-- (Edit Pragmas tab -> Foreign Keys ticked). Foreign keys are
-- what stop an attempt from pointing at a learner or word that
-- doesn't exist.
-- ============================================================


-- ------------------------------------------------------------
-- 0. CLEAN START
-- Drop old tables so this file can be run again without errors.
-- attempts is dropped first because it depends on the other two.
-- ------------------------------------------------------------
DROP TABLE IF EXISTS attempts;
DROP TABLE IF EXISTS learners;
DROP TABLE IF EXISTS words;


-- ------------------------------------------------------------
-- 1. CREATE TABLES
-- ------------------------------------------------------------

-- WORDS: one row per vocabulary word.
-- difficulty can only be 'easy', 'medium' or 'hard'.
CREATE TABLE words (
    word_id     INTEGER PRIMARY KEY,
    word        TEXT    NOT NULL UNIQUE,
    difficulty  TEXT    NOT NULL
                CHECK (difficulty IN ('easy', 'medium', 'hard'))
);

-- LEARNERS: one row per learner.
CREATE TABLE learners (
    learner_id  INTEGER PRIMARY KEY,
    name        TEXT    NOT NULL
);

-- ATTEMPTS: one row every time a learner tries a word.
-- It links learners and words together (many-to-many through attempts).
-- is_correct: 1 = correct, 0 = wrong.
CREATE TABLE attempts (
    attempt_id  INTEGER PRIMARY KEY,
    learner_id  INTEGER NOT NULL,
    word_id     INTEGER NOT NULL,
    is_correct  INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
    FOREIGN KEY (learner_id) REFERENCES learners (learner_id),
    FOREIGN KEY (word_id)    REFERENCES words (word_id)
);


-- ------------------------------------------------------------
-- 2. SAMPLE DATA
-- ------------------------------------------------------------

-- 5 vocabulary words
INSERT INTO words (word_id, word, difficulty) VALUES
    (1, 'Avoid',     'easy'),
    (2, 'Diligent',  'medium'),
    (3, 'Ineffable', 'hard'),
    (4, 'Company',   'easy'),
    (5, 'Adequate',  'medium');

-- 3 learners
-- Zahra has registered but has NOT attempted any word yet (used in Query 4).
INSERT INTO learners (learner_id, name) VALUES
    (1, 'Anisha'),
    (2, 'Fathima'),
    (3, 'Zahra');

-- 10 attempts (every learner_id and word_id exists above)
INSERT INTO attempts (attempt_id, learner_id, word_id, is_correct) VALUES
    (1,  1, 1, 1),   -- Anisha,  Avoid,     correct
    (2,  1, 2, 0),   -- Anisha,  Diligent,  wrong
    (3,  2, 1, 1),   -- Fathima, Avoid,     correct
    (4,  2, 3, 0),   -- Fathima, Ineffable, wrong
    (5,  2, 4, 1),   -- Fathima, Company,   correct
    (6,  1, 3, 0),   -- Anisha,  Ineffable, wrong
    (7,  1, 5, 1),   -- Anisha,  Adequate,  correct
    (8,  1, 4, 1),   -- Anisha,  Company,   correct
    (9,  2, 2, 0),   -- Fathima, Diligent,  wrong
    (10, 2, 3, 0);   -- Fathima, Ineffable, wrong


-- ------------------------------------------------------------
-- 3. THE FIVE REQUIRED QUERIES
-- ------------------------------------------------------------

-- QUERY 1: Attempts per learner
-- How many attempts has each learner made?
-- JOIN links each attempt to its learner, COUNT counts them,
-- GROUP BY makes one result row per learner.
SELECT l.name,
       COUNT(a.attempt_id) AS total_attempts
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name;


-- QUERY 2: Correct answers per learner
-- How many correct answers has each learner submitted?
-- is_correct is 1 or 0, so SUM adds up only the correct ones.
SELECT l.name,
       SUM(a.is_correct) AS correct_answers
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name;


-- QUERY 3: The hardest word
-- Which word is the most difficult based on learner performance?
-- Assumption: the hardest word is the one with the MOST wrong answers
-- (is_correct = 0). WHERE keeps only wrong attempts, COUNT counts
-- them per word, ORDER BY ... DESC puts the biggest number first.
SELECT w.word,
       COUNT(*) AS wrong_answers
FROM words AS w
JOIN attempts AS a ON a.word_id = w.word_id
WHERE a.is_correct = 0
GROUP BY w.word_id, w.word
ORDER BY wrong_answers DESC
LIMIT 1;


-- QUERY 4: Learners with no attempts
-- Which learners registered but never attempted a word?
-- LEFT JOIN keeps EVERY learner, even with no matching attempt.
-- For those learners the attempt columns come back as NULL,
-- so IS NULL finds them.
SELECT l.name
FROM learners AS l
LEFT JOIN attempts AS a ON a.learner_id = l.learner_id
WHERE a.attempt_id IS NULL;


-- QUERY 5: Top scorer
-- Which learner has the highest number of correct answers?
-- Same as Query 2, then ORDER BY DESC + LIMIT 1 keeps only the top row.
SELECT l.name,
       SUM(a.is_correct) AS correct_answers
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name
ORDER BY correct_answers DESC
LIMIT 1;
