# Sprint Retrospective Report: Sprint 1

*Copy this file into `scrum/retrospective/` using your team's naming format. Fill in every field. Replace the italic guidance with your team's information. Due by 11:59 p.m. on the day of the retrospective.*

---

## 1. Meeting Details

**Date:** 12/4/2026

**Facilitator:** Jesse

**Attendees:** Jesse, Grace, Ally

**Absent:** _

---

## 2. Last Sprint's Action Items

*Did we do what we said we would? Did it help? (Sprint 1: write "n/a")*

| Action item | Owner | Done? | Did it help? |
|-------------|-------|-------|--------------|
| Enimies | Jesse |    yes    | yes   |
| Safe Area | Jesse |  no     | no    |
| Attacking    | Jesse |    yes    | yes    |
| Inventory | Ally |  yes   | yes   |
| Enemy Sprites | Grace |   yes  |  yes |
| Sound  |   Ally  | yes | yes    |
| Weapon/Attack Sprite | Grace | yes  | yes   |
| Health/Mana Sprite | Grace | yes  | yes   |
| Inventory Background | Grace | yes  | yes   |
| Settings Background | Grace | yes  | yes   |

---

## 3. The Sprint in Numbers

*Use these to ground the discussion in evidence.*

**Points committed / completed:** 24 / 26

**PRs merged:** 

**CI runs failed / total:** 2 / 34 *(In your repo's **Actions** tab, count the runs from this sprint's dates. Use the **Status** filter to find the failed ones.)*

**Stories carried over:** 1

---

## 4. Observations

*Every member contributes at least one item. Be specific: "three PRs waited more than two days for review" is more useful than "communication could be better."*

*A concrete observation says what happened and backs it up with a specific PR, story, date, or number. Filling in section 3 isn't enough on its own: use its numbers in your observations where they help explain what happened.*

### What went well

- Working together to create aspects of the game at the same time, one person creating art and then another implementing it in the same sprint.
- The clear creation of classes and functions that can be used throughout the various aspects of the game, like resetGame() that is used when you die and in the restart button.
- The sound was sucessfully implemented which makes our game feel a lot more completed and put together.

### What did not go well

- Time management in regards to having to much to do with not enough time which led to us not completing all our Backlog items.
- Conflicts with merging in files which caused a lot of figuring out exactly where our code was having errors and problems with interactions between then. 
- We still encountered errors with pushing and pulling, with code specifically when we experienced conflicts.

### What puzzled us or what we want to try

- Implementing multiple game ares, dungeon and safe zone, and traveling between the two.
- We want to add a game end screen to make it clearer that you were killed by an enemy and need to restart.
- We want to try making the enemies and attacking look smoother like within the actions and animations.

---

## 5. Root Cause

*Pick the most important problem from above and ask "why?" until you reach something the team can change.*

**Problem:** Conflicts while merging 

**Why?** Some of the merges we pushed had overlapping code and conflicts or moved code that made it hard to fix the issues we experienced.

**Root cause:** We were pushing a lot of our code at the same time which made it harder to identify where the conflicts and issues were occuring.

---

## 6. Action Items for Next Sprint

*Two or three items. Each one has an owner and a way to tell whether it worked. (Sprint 4: write "n/a")*

| Action item | Owner | How we will know it worked |
| Establish clearer communication of what is happening where |  Jesse     |   Classes and functions have less conflicts when merging |
| Improve class testing  |  Jesse  | Every file has near 100% coverage over test cases. |

---

## 7. Constitution Changes

*Did this retrospective show that a rule in CONSTITUTION.md isn't working? If so, propose the change here and make it through a pull request. If not, explain why no change is needed. (Sprint 4: write "n/a")*

**Proposed change:** none

**Pull request:** none

**If no change is needed, why not?** All of our general rules are working because we managed to get most of our goals without any major conflicts.

---

## 8. Checklist

- [ 0] Every member contributed observations
- [ 0] Last sprint's action items reviewed
- [ 0] A root cause identified
- [ 0] Action items have owners and success measures (Sprint 4: n/a)
- [ 0] Action items added to the board or next planning report (Sprint 4: n/a)
- [ 0] Constitution change proposed through a pull request, or the reason none is needed explained (Sprint 4: n/a)
- [ 0] Report committed to `scrum/retrospective/` via pull request by 11:59 p.m. on the day of the retrospective
