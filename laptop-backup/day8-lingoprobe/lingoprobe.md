# Lingoprobe – Day 8 QA on the MCQ Activity

> Status: **In progress.** Every "Actual" and "Status" field stays *Pending* until the test is really run.
> Nothing here is a confirmed result yet.

---

## 1. Project details

| Field | Details |
|---|---|
| Intern | Mehek Murthuza |
| Program | Lingotran LaunchPad – Day 8 |
| Project | Lingoprobe |
| Module under test | MCQ activity |
| Test type | Manual, functional, edge case, cross-device |
| Test account | Provided by mentor (no real learner data used) |
| Date | _Pending_ |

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
| 1 | Opens MCQ activity | Activity page opens | _Pending_ | |
| 2 | Waits for quiz | First question loads | _Pending_ | |
| 3 | Reads question | Question is clear and readable | _Pending_ | |
| 4 | Looks at options | Options shown, no duplicates | _Pending_ | |
| 5 | Picks an answer | Option highlights | _Pending_ | |
| 6 | Clicks Next | Next question loads, answer saved | _Pending_ | |
| 7 | Skips a question | Warning or allowed (confirm) | _Pending_ | |
| 8 | Clicks Submit | Quiz submits once | _Pending_ | |
| 9 | Views result | Correct score shown | _Pending_ | |
| 10 | Tries again | Restart option (confirm) | _Pending_ | |

**Questions for mentor (answers needed):**

| Question | Answer |
|---|---|
| Can a learner skip a question? What should happen? | _Pending_ |
| Can they go back to a previous question? | _Pending_ |
| Is there a timer? | _Pending_ |
| Is the score saved? Can they retake the quiz? | _Pending_ |
| Which link and test account to use? | _Pending_ |

## 4. Test environment

| Item | Phone | Laptop |
|---|---|---|
| Device model | _Pending_ | _Pending_ |
| OS | _Pending_ | Windows 11 |
| Browser + version | _Pending_ | Chrome _(version pending)_ |
| Screen size | _Pending_ | _Pending_ |
| Network | _Pending_ | _Pending_ |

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
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Note load time |

### TC-02 – Select and change an answer
| Field | Description |
|---|---|
| Test Scenario | Answer selection |
| Preconditions | Quiz open on Q1 |
| Test Steps | 1. Tap option A. 2. Tap option C. |
| Test Data | Any question |
| Expected Result | A highlights, then C highlights and A un-highlights. Only one option is selected at a time. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Note whether changing the answer is allowed (confirm) |

### TC-03 – Move between questions, answer is kept
| Field | Description |
|---|---|
| Test Scenario | Question navigation |
| Preconditions | Quiz open on Q1 |
| Test Steps | 1. Pick an answer on Q1. 2. Click Next. 3. Go back to Q1 (if a Previous button exists). |
| Test Data | Any answer |
| Expected Result | Q2 loads. Going back shows the Q1 answer still selected. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | If there's no back option, note it and mark this step N/A (confirm) |

### TC-04 – Submit with all answers, score is correct
| Field | Description |
|---|---|
| Test Scenario | Quiz submission and result calculation |
| Preconditions | Know the correct answers (ask mentor) |
| Test Steps | 1. Answer every question, getting a known number right on purpose (e.g. 7 right). 2. Submit. 3. Check the result. |
| Test Data | Planned answers: _Pending_ |
| Expected Result | Result shows exactly the planned score (e.g. 7/10) |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Write down which questions you got right |

### TC-05 – Submit with no answer chosen *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Unanswered questions |
| Preconditions | Quiz open |
| Test Steps | 1. Don't pick any option. 2. Click Next or Submit. |
| Test Data | None |
| Expected Result | A clear warning, or the skip is counted as unanswered and shown in the result **(confirm)**. No crash or blank screen. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | |

### TC-06 – Double-click Submit *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Repeated clicking |
| Preconditions | All questions answered, on the last question |
| Test Steps | 1. Double-click (or double-tap) Submit fast. |
| Test Data | Any answers |
| Expected Result | Quiz submits only once. One result and one score, with no duplicate or doubled score. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Also try tapping an option very fast several times |

### TC-07 – Refresh halfway *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Refresh behaviour |
| Preconditions | Answered about half the questions |
| Test Steps | 1. Answer Q1–Q5. 2. Refresh the page (F5 / pull down on phone). |
| Test Data | Any answers |
| Expected Result | Progress kept, or quiz restarts cleanly with a message **(confirm)**. No broken screen and no wrong score. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Note exactly what happens to saved answers |

### TC-08 – Slow internet *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Network interruption |
| Preconditions | Quiz not yet opened |
| Test Steps | **Laptop:** Ctrl+Shift+I → Network tab → set "Slow 3G" → open quiz → answer → submit. **Phone:** open quiz, turn airplane mode on for ~5 sec at Q3, then off, and continue. |
| Test Data | Slow 3G / airplane mode |
| Expected Result | Loading indicator or clear error message, answers not lost, Submit works once connection is back |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Set the Network tab back to "No throttling" after |

### TC-09 – Small screen *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Device responsiveness |
| Preconditions | Quiz open |
| Test Steps | **Phone:** use normally in portrait, then landscape. **Laptop:** Ctrl+Shift+I → device toolbar (Ctrl+Shift+M) → choose a small phone (e.g. 320px wide). Go through the full quiz. |
| Test Data | 320px width |
| Expected Result | Question, all options and buttons fully visible and tappable. No cut-off text, no sideways scrolling. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | Watch long options |

### TC-10 – Browser Back button *(handbook edge case)*
| Field | Description |
|---|---|
| Test Scenario | Back button during and after the quiz |
| Preconditions | Quiz in progress |
| Test Steps | 1. On Q4, press the browser/phone Back button. 2. Finish and submit, then press Back on the result page. |
| Test Data | Any answers |
| Expected Result | No crash. Back during the quiz warns or keeps progress **(confirm)**. Back after submit does not allow submitting again. |
| Actual Result | _Pending_ |
| Status | _Pending_ |
| Remarks | |

## 6. Edge case checklist (handbook)

| # | Edge case | Covered by | Done |
|---|---|---|---|
| 1 | No answer chosen | TC-05 | ⬜ |
| 2 | Double-clicking Submit | TC-06 | ⬜ |
| 3 | Refreshing halfway | TC-07 | ⬜ |
| 4 | Slow internet | TC-08 | ⬜ |
| 5 | Small screen | TC-09 | ⬜ |
| 6 | Back button | TC-10 | ⬜ |

Extra ideas (not required by the handbook): very long option text, rotating the phone mid-quiz, opening the quiz in two tabs at once.

## 7. Phone and laptop execution results

| Test ID | Phone Result | Laptop Result | Difference | Final Status |
|---|---|---|---|---|
| TC-01 | _Pending_ | _Pending_ | | _Pending_ |
| TC-02 | _Pending_ | _Pending_ | | _Pending_ |
| TC-03 | _Pending_ | _Pending_ | | _Pending_ |
| TC-04 | _Pending_ | _Pending_ | | _Pending_ |
| TC-05 | _Pending_ | _Pending_ | | _Pending_ |
| TC-06 | _Pending_ | _Pending_ | | _Pending_ |
| TC-07 | _Pending_ | _Pending_ | | _Pending_ |
| TC-08 | _Pending_ | _Pending_ | | _Pending_ |
| TC-09 | _Pending_ | _Pending_ | | _Pending_ |
| TC-10 | _Pending_ | _Pending_ | | _Pending_ |

Rule: Final Status is FAIL if it fails on **either** device.

## 8. Bug reports

_Only for confirmed failures, each reproduced twice. None yet._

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

Language: _Pending (Kannada or Hindi)_
Source: 10 questions from approved test data (from mentor).

> AI suggestions are **not verified truth**. Anything marked ⚠️ needs checking by a fluent speaker.

| Question ID | Original Question | Identified Issue | Explanation | Suggested Correction |
|---|---|---|---|---|
| V-01 | _Pending_ | | | |
| V-02 | _Pending_ | | | |
| V-03 | _Pending_ | | | |
| V-04 | _Pending_ | | | |
| V-05 | _Pending_ | | | |
| V-06 | _Pending_ | | | |
| V-07 | _Pending_ | | | |
| V-08 | _Pending_ | | | |
| V-09 | _Pending_ | | | |
| V-10 | _Pending_ | | | |

Checked for: spelling, meaning, translation, grammar, more than one correct answer, wrong options, duplicate options, unclear questions, cultural context.

## 10. Accessibility findings (optional)

| Check | Result | Notes |
|---|---|---|
| Page zoomed to 200% – text readable, no overflow | _Pending_ | |
| Buttons still visible and usable at 200% | _Pending_ | |
| Keyboard only – focus outline visible (Tab) | _Pending_ | |
| Options selectable with keyboard (Tab / arrows / Space) | _Pending_ | |
| Submit works with Enter, no mouse | _Pending_ | |

## 11. Final testing summary

| Item | Count |
|---|---|
| Test cases written | 10 |
| Executed on phone | _Pending_ |
| Executed on laptop | _Pending_ |
| PASS | _Pending_ |
| FAIL | _Pending_ |
| BLOCKED | _Pending_ |
| Bugs reported | _Pending_ |

Top 3 bugs for the mentor: _Pending_

## 12. Pending issues and recommendations

- _Pending after testing._
