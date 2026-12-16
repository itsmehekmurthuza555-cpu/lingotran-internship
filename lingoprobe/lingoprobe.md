# Lingoprobe – Day 8 QA on the MCQ Activity

> Status: **Tested in Chrome at laptop size and phone size (15 Dec 2026). Real phone run still pending.**
> Tested build: https://mehekuza.github.io/lingotran-internship/day8-lingoprobe/ (the 10-question Kannada vocab MCQ).
> Phone results below come from Chrome's phone-size mode (375×667, touch on), not a real phone yet.

---

## 1. Project details

| Field | Details |
|---|---|
| Intern | Mehek Murthuza |
| Program | Lingotran LaunchPad – Day 8 |
| Project | Lingoprobe |
| Module under test | MCQ activity |
| Test type | Manual, functional, edge case, cross-device |
| Test account | None needed (quiz has no login, no real learner data used) |
| Date | 15 Dec 2026 |

## 2. QA objectives

- Check that the MCQ activity works from start to finish (open → answer → submit → result).
- Test the handbook edge cases: no answer chosen, double-clicking Submit, refreshing halfway, slow internet, small screen and the Back button.
- Run all 10 tests on one phone and one laptop and mark each PASS / FAIL / BLOCKED.
- Write bug reports for confirmed failures (each reproduced twice).
- Check 10 Kannada or Hindi vocabulary questions with AI help.

## 3. Product flow observations (mentor demo)

Expected journey (usual MCQ quiz, **to be confirmed in the demo**):

```
Open activity → Quiz loads → Read question → See options → Pick answer
→ Next question → (Unanswered?) → Submit → See result → (Restart?)
```

Risky steps to test hard: quiz loading, picking an answer, unanswered questions, Submit, result.

| Step | User action | Expected response | Actual response | Notes |
|---|---|---|---|---|
| 1 | Opens MCQ activity | Activity page opens | Start screen with "Start quiz" button | |
| 2 | Waits for quiz | First question loads | Q1 + 4 options load in under 0.2 s | |
| 3 | Reads question | Question is clear and readable | "What is the Kannada word for 'Water'?" | |
| 4 | Looks at options | Options shown, no duplicates | 4 options, Kannada script + romanised in brackets | |
| 5 | Picks an answer | Option highlights | Picked option gets a purple border | |
| 6 | Clicks Next | Next question loads, answer saved | Yes, and Previous shows the saved answer | |
| 7 | Skips a question | Warning or allowed (confirm) | Not allowed: "Pick an answer first." | |
| 8 | Clicks Submit | Quiz submits once | Next turns into Submit on Q10, submits once | |
| 9 | Views result | Correct score shown | Score + review of every question with the right answer | |
| 10 | Tries again | Restart option (confirm) | "Try again" button restarts from Q1 | |

**Questions for mentor (answers needed):**

| Question | Answer |
|---|---|
| Can a learner skip a question? What should happen? | In this build: no, shows "Pick an answer first." (mentor to confirm this is intended) |
| Can they go back to a previous question? | Yes, Previous button |
| Is there a timer? | No timer in this build |
| Is the score saved? Can they retake the quiz? | Saved in the browser (localStorage); "Try again" retakes |
| Which link and test account to use? | https://mehekuza.github.io/lingotran-internship/day8-lingoprobe/ , no account needed |

## 4. Test environment

| Item | Phone | Laptop |
|---|---|---|
| Device model | Chrome phone-size mode (real phone: pending) | Laptop |
| OS | Pending (real phone) | Windows 11 |
| Browser + version | Chromium (phone emulation, touch on) | Chromium |
| Screen size | 375×667 (also 320×568 and 667×375 landscape) | 1366×768 |
| Network | Normal, then offline at Q5 | Normal, then offline at Q5 |

## 5. Test cases

> "**(confirm)**" = expected behaviour I still need to confirm with the mentor or product owner.

### TC-01 – Quiz loads correctly
| Field | Description |
|---|---|
| Test Scenario | Opening the MCQ activity |
| Preconditions | Logged in with the test account, normal internet |
| Test Steps | 1. Open the MCQ activity link. 2. Wait for the first question. |
| Test Data | Test account |
| Expected Result | First question and all its options load fully, with no errors |
| Actual Result | Q1 and 4 options loaded in 0.19 s (laptop) / 0.11 s (phone size). No console errors. |
| Status | PASS |
| Remarks | Note load time |

### TC-02 – Select and change an answer
| Field | Description |
|---|---|
| Test Scenario | Answer selection |
| Preconditions | Quiz open on Q1 |
| Test Steps | 1. Tap option A. 2. Tap option C. |
| Test Data | Any question |
| Expected Result | A highlights, then C highlights and A un-highlights. Only one option is selected at a time. |
| Actual Result | Tapped A then C: only C stays selected, A un-highlights. Changing the answer is allowed. |
| Status | PASS |
| Remarks | Note whether changing the answer is allowed (confirm) |

### TC-03 – Move between questions, answer is kept
| Field | Description |
|---|---|
| Test Scenario | Question navigation |
| Preconditions | Quiz open on Q1 |
| Test Steps | 1. Pick an answer on Q1. 2. Click Next. 3. Go back to Q1 (if a Previous button exists). |
| Test Data | Any answer |
| Expected Result | Q2 loads. Going back shows the Q1 answer still selected. |
| Actual Result | Next loads Q2. Previous goes back to Q1 with the answer still selected. |
| Status | PASS |
| Remarks | If there's no back option, note it and mark this step N/A (confirm) |

### TC-04 – Submit with all answers, score is correct
| Field | Description |
|---|---|
| Test Scenario | Quiz submission and result calculation |
| Preconditions | Know the correct answers (ask mentor) |
| Test Steps | 1. Answer every question, getting a known number right on purpose (e.g. 7 right). 2. Submit. 3. Check the result. |
| Test Data | Planned answers: all right except Q2, Q5 and Q8 (expected 7/10) |
| Expected Result | Result shows exactly the planned score (e.g. 7/10) |
| Actual Result | Got Q2, Q5 and Q8 wrong on purpose. Result showed 7/10 with a review of all 10. |
| Status | PASS |
| Remarks | Write down which questions you got right |

### TC-05 – Submit with no answer chosen *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Unanswered questions |
| Preconditions | Quiz open |
| Test Steps | 1. Don't pick any option. 2. Click Next or Submit. |
| Test Data | None |
| Expected Result | A clear warning, or the skip is counted as unanswered and shown in the result **(confirm)**. No crash or blank screen. |
| Actual Result | Next with nothing picked shows "Pick an answer first." and stays on the question. Same on the Submit step. |
| Status | PASS |
| Remarks | |

### TC-06 – Double-click Submit *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Repeated clicking |
| Preconditions | All questions answered, on the last question |
| Test Steps | 1. Double-click (or double-tap) Submit fast. |
| Test Data | Any answers |
| Expected Result | Quiz submits only once. One result and one score, with no duplicate or doubled score. |
| Actual Result | Double-clicked Submit: one result screen, score 7/10, not doubled. |
| Status | PASS |
| Remarks | Also try tapping an option very fast several times |

### TC-07 – Refresh halfway *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Refresh behaviour |
| Preconditions | Answered about half the questions |
| Test Steps | 1. Answer Q1–Q5. 2. Refresh the page (F5 / pull down on phone). |
| Test Data | Any answers |
| Expected Result | Progress kept, or quiz restarts cleanly with a message **(confirm)**. No broken screen and no wrong score. |
| Actual Result | Answered Q1–Q5, refreshed: came back on Q6 with all earlier answers kept. |
| Status | PASS |
| Remarks | Note exactly what happens to saved answers |

### TC-08 – Slow internet *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Network interruption |
| Preconditions | Quiz not yet opened |
| Test Steps | **Laptop:** Ctrl+Shift+I → Network tab → set "Slow 3G" → open quiz → answer → submit. **Phone:** open quiz, turn airplane mode on for ~5 sec at Q3, then off, and continue. |
| Test Data | Slow 3G / airplane mode |
| Expected Result | Loading indicator or clear error message, answers not lost, Submit works once connection is back |
| Actual Result | Went offline at Q5: quiz kept working and submitted, because it needs no internet after loading. |
| Status | PASS |
| Remarks | Set the Network tab back to "No throttling" after |

### TC-09 – Small screen *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Device responsiveness |
| Preconditions | Quiz open |
| Test Steps | **Phone:** use normally in portrait, then landscape. **Laptop:** Ctrl+Shift+I → device toolbar (Ctrl+Shift+M) → choose a small phone (e.g. 320px wide). Go through the full quiz. |
| Test Data | 320px width |
| Expected Result | Question, all options and buttons fully visible and tappable. No cut-off text, no sideways scrolling. |
| Actual Result | At 320×568 and 667×375 landscape: no sideways scroll, nothing cut off, all buttons tappable. |
| Status | PASS |
| Remarks | Watch long options |

### TC-10 – Browser Back button *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Back button during and after the quiz |
| Preconditions | Quiz in progress |
| Test Steps | 1. On Q4, press the browser/phone Back button. 2. Finish and submit, then press Back on the result page. |
| Test Data | Any answers |
| Expected Result | No crash. Back during the quiz warns or keeps progress **(confirm)**. Back after submit does not allow submitting again. |
| Actual Result | Back mid-quiz leaves the page (no warning) but coming back resumes at the same question. Back after submit: result still shown, can't submit again. |
| Status | PASS (see BUG-02) |
| Remarks | |

## 6. Edge case checklist (handbook)

| # | Edge case | Covered by | Done |
|---|---|---|---|
| 1 | No answer chosen | TC-05 | ✅ |
| 2 | Double-clicking Submit | TC-06 | ✅ |
| 3 | Refreshing halfway | TC-07 | ✅ |
| 4 | Slow internet | TC-08 | ✅ |
| 5 | Small screen | TC-09 | ✅ |
| 6 | Back button | TC-10 | ✅ |

Extra ideas (not required by the handbook): very long option text, rotating the phone mid-quiz, opening the quiz in two tabs at once.

## 7. Phone and laptop execution results

| Test ID | Phone Result | Laptop Result | Difference | Final Status |
|---|---|---|---|---|
| TC-01 | PASS (phone size) | PASS | None | PASS |
| TC-02 | PASS (phone size) | PASS | None | PASS |
| TC-03 | PASS (phone size) | PASS | None | PASS |
| TC-04 | PASS (phone size) | PASS | None | PASS |
| TC-05 | PASS (phone size) | PASS | None | PASS |
| TC-06 | PASS (phone size) | PASS | None | PASS |
| TC-07 | PASS (phone size) | PASS | None | PASS |
| TC-08 | PASS (phone size) | PASS | None | PASS |
| TC-09 | PASS (phone size) | PASS | None | PASS |
| TC-10 | PASS (phone size) | PASS | None | PASS |

Rule: Final Status is FAIL if it fails on **either** device.

## 8. Bug reports

No test case failed. These are small issues I found while testing, each seen 2/2 times in Chrome. BUG-01 still needs checking on a real phone.

```
Bug ID:               BUG-01
Bug Title:            First option looks selected after tapping Start on phone
Module:               MCQ activity
Environment:          Chrome phone-size mode, 375×667, touch on
Severity:             Low
Priority:             P3 (suggested – mentor decides)
Steps to Reproduce:   1. Open the quiz on a phone. 2. Tap "Start quiz".
Expected Result:      No option looks chosen until the learner taps one
Actual Result:        The option under your finger keeps the light purple hover colour,
                      which looks almost the same as "selected"
Reproducibility:      2/2 in emulation (real phone: pending)
Impact:               Learner may think an answer is already picked
Suggested Fix:        Only apply the hover colour on devices with a mouse:
                      @media (hover: hover) { .option:hover { ... } }
```

```
Bug ID:               BUG-02
Bug Title:            No warning when pressing Back in the middle of the quiz
Module:               MCQ activity
Environment:          Laptop and phone size, Chromium
Severity:             Low
Priority:             P3 (suggested)
Steps to Reproduce:   1. Answer up to Q5. 2. Press the browser Back button.
Expected Result:      A warning, or progress kept (confirm with mentor)
Actual Result:        Leaves the quiz with no warning. Progress IS kept when you come back.
Reproducibility:      2/2
Impact:               Small. Learner might think they lost their answers
Suggested Fix:        Show "Your answers are saved" when they come back
```

```
Bug ID:               BUG-03
Bug Title:            Correct answers follow a repeating pattern (B, A, C, D, A, B, C, D, A, B)
Module:               MCQ activity – question content
Environment:          Any
Severity:             Medium
Priority:             P2 (suggested)
Steps to Reproduce:   1. Finish the quiz. 2. Look at which option was right for each question.
Expected Result:      Correct answer position is random
Actual Result:        Right answer is always in position 2,1,3,4,1,2,3,4,1,2 – easy to spot and guess
Reproducibility:      Always (fixed in the question data)
Impact:               Learners can score well without knowing the words
Suggested Fix:        Shuffle the options each time a question is shown
```

Other small notes: after pressing Start with the keyboard, focus jumps to the top of the page (needs one extra Tab). Opening the quiz in two tabs makes them overwrite each other's saved answers.

Template:

```
Bug ID:
Bug Title:            [What broke] when [action] on [screen/device]
Module:               MCQ activity
Environment:
Device:
Browser:
Severity:             Critical / High / Medium / Low
Priority:             P0 / P1 / P2 / P3 (suggested – mentor decides)
Preconditions:
Steps to Reproduce:   1. 2. 3.
Expected Result:
Actual Result:
Reproducibility:      e.g. 2/2 times
Evidence:             screenshot/video file name (kept private, not pasted into AI)
Impact:
Suggested Fix:
```

## 9. AI vocabulary quality review

Language: Kannada
Source: the 10 questions in the Lingoprobe MCQ (index.html).

> AI suggestions are **not verified truth**. Anything marked ⚠️ needs checking by a fluent speaker.

| Question ID | Original Question | Identified Issue | Explanation | Suggested Correction |
|---|---|---|---|---|
| V-01 | Water → ನೀರು (neeru) | None found | Correct and common word | – |
| V-02 | Book → ಪುಸ್ತಕ (pustaka) | None found | Correct | – |
| V-03 | House → ಮನೆ (mane) | None found | Correct | – |
| V-04 | Meal → ಊಟ (oota) | Meaning is a bit wide ⚠️ | ಊಟ is used for meal and also for lunch/food in general | Fine to keep; could say "meal / food" |
| V-05 | Sun → ಸೂರ್ಯ (soorya) | Romanisation ⚠️ | Often written "surya" | Keep, or show "soorya / surya" |
| V-06 | Mother → ಅಮ್ಮ (amma) | Informal word ⚠️ | ಅಮ್ಮ is the everyday word; the formal one is ತಾಯಿ (taayi) | Keep ಅಮ್ಮ, maybe mention ತಾಯಿ |
| V-07 | Flower → ಹೂವು (hoovu) | None found | Also said as ಹೂ (hoo) | – |
| V-08 | Tree → ಮರ (mara) | None found | Correct | – |
| V-09 | Milk → ಹಾಲು (haalu) | None found | Correct | – |
| V-10 | Friend → ಸ್ನೇಹಿತ (snehita) | Gender ⚠️ | ಸ್ನೇಹಿತ is male/general; female is ಸ್ನೇಹಿತೆ; ಗೆಳೆಯ/ಗೆಳತಿ is also common | Keep, note the female form |

Checked for: spelling, meaning, translation, grammar, more than one correct answer, wrong options, duplicate options, unclear questions, cultural context.

Whole-quiz issue: the same 10 words are reused as the wrong options, so by the end learners can guess by elimination. No duplicate options inside a question, and only one correct answer each.

## 10. Accessibility findings (optional)

| Check | Result | Notes |
|---|---|---|
| Page zoomed to 200% – text readable, no overflow | PASS (checked at 683×384, same as 200% on 1366×768) | |
| Buttons still visible and usable at 200% | PASS | |
| Keyboard only – focus outline visible (Tab) | PASS (orange outline) | |
| Options selectable with keyboard (Tab / arrows / Space) | PASS | |
| Submit works with Enter, no mouse | PASS (after Start, focus jumps to top – one extra Tab) | |

## 11. Final testing summary

| Item | Count |
|---|---|
| Test cases written | 10 |
| Executed on phone | 10 (phone-size Chrome; real phone pending) |
| Executed on laptop | 10 |
| PASS | 10 |
| FAIL | 0 |
| BLOCKED | 0 |
| Bugs reported | 3 (all Low/Medium) |

Top 3 bugs for the mentor:
1. BUG-03 – correct answers follow a repeating pattern, so learners can guess (Medium)
2. BUG-01 – first option looks selected after tapping Start on phone (Low, confirm on real phone)
3. BUG-02 – no warning on Back mid-quiz, though progress is saved (Low)

## 12. Pending issues and recommendations

- Run TC-01 to TC-10 once on a real phone and update the phone column (mainly to confirm BUG-01).
- Shuffle answer options so the right answer isn't in a pattern.
- Get a fluent Kannada speaker to check the ⚠️ items in section 9.
- Ask mentor: should learners be allowed to skip questions?
