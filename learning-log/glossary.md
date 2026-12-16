# Glossary

1. Repository (Repo) – A folder where we keep all the files of our project. 
Git helps us track the changes made to those files.

2. Commit – Saving the changes i made in our project with a small message about what i have changed changed.

3. Push – Uploading my saved changes from my computer to GitHub.

4. GitHub Pages – A free feature in GitHub that helps us publish my website online so others can visit it.

5. Live Server – A VS Code extension that helps us open our HTML page in a browser and automatically refreshes it whenever i make changes and save the file.

# JavaScript words

- **Variable**: a named box that stores a value. Example: `let name = "Mehek";`
- **Array**: it is a collection of multiple items stored togather in programe  , inside `[ ]`. Example: `["milk", "water"]`
- **Object**:it s a collection of related data stored as key-value pairs in JavaScript, inside `{ }`. Example: `{ word: "Water", meaning: "neeru" }`
- **Function**: a reusable block of code . Example: `function isEven(num) { ... }`
- **Loop**: repeats code for each item, so you don't have to write it again and again. Example: `for (let word of words) { ... }`

# SQL words (Day 7 – LingoVault)

Today I built a small database called LingoVault in DB Browser for SQLite. It has 3 tables: words (my 5 vocab words like Avoid and Ineffable), learners (Anisha, Fathima and Zahra) and attempts (10 tries showing who got which word right or wrong). These are the 5 terms that finally made sense to me while building it.

6. Primary Key – The unique ID for every row, like a roll number. No two rows can have the same one and it can't be empty. In my words table, word_id is the primary key, so Avoid is always 1 and Ineffable is always 3.

7. Foreign Key – A column that points to the primary key of another table. In my attempts table, learner_id points to the learners table and word_id points to the words table. This was cool because the database won't even let me add an attempt for a learner who doesn't exist. It just throws an error.

8. JOIN – How you connect two tables in one query. My attempts table only has numbers like learner_id = 1, so I used JOIN to match it with the learners table and show the actual name, Anisha. A LEFT JOIN keeps every learner, even if they have no attempts, which is how I found Zahra.

9. GROUP BY – Puts rows into groups so you can count or add them up for each group. I used GROUP BY with COUNT to find how many attempts each learner made (Anisha 5, Fathima 5), and with SUM to count correct answers (Anisha 3, Fathima 2).

10. NULL – Means "nothing is there". It's not 0 and it's not empty text. After my LEFT JOIN, Zahra had NULL in all the attempt columns because she never tried a word, so WHERE attempt_id IS NULL picked her out. I also learned you have to write IS NULL, because = NULL doesn't work.
