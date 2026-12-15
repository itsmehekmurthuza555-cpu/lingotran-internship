
DROP TABLE IF EXISTS attempts;
DROP TABLE IF EXISTS learners;
DROP TABLE IF EXISTS words;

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

-- ATTEMPTS

CREATE TABLE attempts (
    attempt_id  INTEGER PRIMARY KEY,
    learner_id  INTEGER NOT NULL,
    word_id     INTEGER NOT NULL,
    is_correct  INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
    FOREIGN KEY (learner_id) REFERENCES learners (learner_id),
    FOREIGN KEY (word_id)    REFERENCES words (word_id)
);


-- 2. SAMPLE DATA
INSERT INTO words (word_id, word, difficulty) VALUES
    (1, 'Avoid',     'easy'),
    (2, 'Diligent',  'medium'),
    (3, 'Ineffable', 'hard'),
    (4, 'Company',   'easy'),
    (5, 'Adequate',  'medium');

-- 3 learners
INSERT INTO learners (learner_id, name) VALUES
    (1, 'Anisha'),
    (2, 'Fathima'),
    (3, 'Zahra');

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


-- 3. THE FIVE REQUIRED QUERIES

-- QUERY 1: Attempts per learner (JOIN + COUNT + GROUP BY)
SELECT l.name,
       COUNT(a.attempt_id) AS total_attempts
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name;

-- QUERY 2: Correct answers per learner (SUM adds up the 1s)
SELECT l.name,
       SUM(a.is_correct) AS correct_answers
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name;

-- QUERY 3: Hardest word = the word with the most wrong answers
SELECT w.word,
       COUNT(*) AS wrong_answers
FROM words AS w
JOIN attempts AS a ON a.word_id = w.word_id
WHERE a.is_correct = 0
GROUP BY w.word_id, w.word
ORDER BY wrong_answers DESC
LIMIT 1;


-- QUERY 4: Learners with no attempts (LEFT JOIN + IS NULL)
SELECT l.name
FROM learners AS l
LEFT JOIN attempts AS a ON a.learner_id = l.learner_id
WHERE a.attempt_id IS NULL;


-- QUERY 5: Top scorer

SELECT l.name,
       SUM(a.is_correct) AS correct_answers
FROM learners AS l
JOIN attempts AS a ON a.learner_id = l.learner_id
GROUP BY l.learner_id, l.name
ORDER BY correct_answers DESC
LIMIT 1;
