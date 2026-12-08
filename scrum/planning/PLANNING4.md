# Sprint Planning Report: Sprint 1

---

## 1. Meeting Details

**Date:** 12/7/2026

**Scrum Master:** Jesse Homan

**Attendees:** Grace, Ally, Jesse

**Absent:** Sri

---

## 2. Sprint Goal

*One or two sentences describing a playable outcome, not a list of tickets. e.g., "A player can create a character and enter the first dungeon."*

Put the final touches on the game so that the gameplay can repeat indefinitely.
_

---

## 3. Capacity and Velocity

**Sprint dates:** 12/7/2026 - 12/16/2026

**Velocity last sprint (points completed):** 24

**Average velocity so far:** 14.3

**Known absences or reduced availability this sprint:** 

**Points committed this sprint:** 

**Why this commitment is realistic:** *(Compare it to your velocity and capacity. If you are committing more than last sprint's velocity, explain why.)*


---

## 4. Committed Backlog Items

*Every item listed here must meet the Definition of Ready in your constitution. Items should be taken from the top of the product backlog in priority order. If you skipped a higher-priority item, explain why under "Notes".*

| Issue # | User story | Estimate | Owner | Ready? | 9 7 10
|---------|------------|----------|-------|--------|
| Randomly Generated Dungeons    | As a player, if I enter a dungeon, randomly generated enemies spawn in and move around
 |    5      |   Jesse    | [ ]    |
| Safe Area  | As a player, when I start the game, I want to begin in an area without any enemies.
 |     5     |  Jesse   | [ ]    |
| Health Bar  | As a player, when I take damage, I want to see how much health I have left
 |    3     |  Ally     | [ ]    |
| More Enemies | As a player, when I play the game, I want to see more enemies with unique movement and mechanics
 |  3  |  Jesse  | [ ]    |
| Difficulty Scaling |   As a player, as I continue in the dungeon, the enemies should get harder and tougher
   |   3  | Ally | [ ] |
| Death Screen |  As a player, If I die, I want to be notified of my death before returning to the menu.
|   3  | Grace  | [ ]    |
| More Sounds |  As a player, If I am playing the game, I want there to be sound effects.
|   3  | Ally  | [ ]    |

**Total points:** 25

**Notes:** _

---

## 5. Task Breakdown

*Break each story into tasks. Include tasks for writing tests and reviewing PRs, not only coding.*

### Issue 1: Randomly Generated Dungeons
As a player, if I enter a dungeon, randomly generated enemies spawn in and move around
- Enemies and walls positions should be randomized.
- Walls should not spawn on top of enemies and players
- Walls should be breakable, so players don't get soft locked

  
### Issue 2: Safe Area
As a player, when I start the game, I want to begin in an area without any enemies.
- Player should start in the safe area
- A door should be at the side of the screen that allows the player to enter the dungeon.
- Safe area should have wall collisions so the player can't go out of bounds.
- Safe areas should also show up between dungeons.
- There should be upgrades/healing pedestals that allow you to choose between more damage or health.

### Issue 3: Health Bar
As a player, when I take damage, I want to see how much health I have left
- Draw a total of 6 hearts in the top left corner of the screen.
- When the player takes damage, the hearts should decrease
- Empty hearts should be left to indicate max health.

### Issue 4: More Enemies
As a player, when I play the game, I want to see more enemies with unique movement and mechanics
- Create a Mole enemy that burrows underground and pops up in intervals
- Create a Snail enemy that moves slowly, but instantly kills you if it touches you.

### Issue 5: Difficulty Scaling
As a player, as I continue in the dungeon, the enemies should get harder and tougher
- Each dungeon should carry a danger value that increases each time one is cleared.
- At a certain point, the danger value should stop increasing, and begin to amplify the enemy health.

### Issue 6: Death Screen
As a player, If I die, I want to be notified of my death before returning to the menu.
- If the player's health falls below zero, a death screen will show up.
- A death sound should also be played during the duration of the end screen
- After a few seconds, it returns to the title screen.

### Issue 7: More Sounds
As a player, If I am playing the game, I want there to be sound effects.
- Find copyright free sounds
- Volume button also decreases how loud the sounds are





---

## 6. Work Distribution

| Member | Stories owned | Points |
|--------|---------------|--------|
| Jesse  |       3       |    15   |
| Grace  |       1       |    3  |
| Ally   |       3      |     9  |
|        |               |        |

*If the work is not balanced, explain why:*

Grace is drawing a lot of the sprites for Jesse and Ally's tasks, so she isn't dedicated a lot of points this sprint.

---

## 7. Stories Split or Deferred

*Did you split any stories that were too large for one sprint, or move stories back to the backlog? List them and say why.*

No

---

## 8. Retrospective Follow-Through

*Which action items from last sprint's retrospective are part of this sprint's plan, and how? (Sprint 1: write "n/a")*

| Action item | How it shows up in this sprint |
|-------------|--------------------------------|
| Establish clearer responsibilities between classes  |  Create generic classes that more specialized classes can implement |
| Improve class testing | Encourage members to continuously test their code as they implement it |


---

## 9. Risks and Dependencies

*What might stop the team from meeting the sprint goal? Which stories depend on others being finished first?*

Lack of time
A lot of issues require sprites to be drawn for them, particularly the new enemies and safe area upgrades.
---

## 10. Checklist

- [ 0] Sprint goal written
- [ 0] Every committed story meets the Definition of Ready
- [ 0] Every story has an owner
- [ 0] Board updated: committed stories in the sprint, tasks created
- [ 0] Commitment compared to velocity
- [ 0] Report committed to `scrum/planning/` via pull request
