# Sprint Review Report: Sprint _

*Copy this file into `scrum/review/` using your team's naming format. Fill in every field. Replace the italic guidance with your team's information. Due by 11:59 p.m. on the day of the review.*

---

## 1. Meeting Details

**Date:** 12/4/2026

**Scrum Master:** Jesse

**Attendees:** Jesse, Grace, Ally

**Absent:** _

**Presenter:** Jesse

**Deployed build reviewed:** [*(GitHub Pages URL)*](https://github.com/JMU-CS345/F26Team10)

**Release PR into `production`:** *(link; merge it before the review begins)*

---

## 2. Sprint Goal

*Tell the stakeholder whether the sprint delivered what it set out to.*

**The goal we set:** The player should be able to select between different classes and restart the game (in addition to movement from the previous sprint).

**Did we meet it?** *(Yes / Partly / No, and one sentence explaining why)*

Yes. While we did not meet one of our requirements, the core mechanics that we set out to implement were all successfully implemented.

---

## 3. Committed Items: Done or Not Done

*Done means the item meets every point of your Definition of Done, including "works in the deployed build." There is no "mostly done."*

*The presenter credits the members who built each story during the demo.*

| Issue # | User story | Estimate | Owner | Done? | Built by |
|---------|------------|----------|-------|--------|
| Enemies    | As a player, if I enter a dungeon, randomly generated enemies spawn in and move around
 |    5      |   Jesse    | yes | Jesse |
| Safe Area  | As a player, when I start the game, I want to begin in an area without any enemies.
 |     2     |  Jesse     | yes | Jesse |
| Attacking  | As a player, if I enter a dungeon full of enemies, I want the ability to fight back.
 |    2     |  Jesse     | yes | Jesse |
| Inventory | As a player, if I click the e button, I am given a menu to see what I have equipped.
 |  5  |  Ally  | yes | Ally |
| Enemy Sprites |   As a player, if I see an enemy, it should be distinct
   |   2  | Grace | yes | Grace |
| Sound |  As a player, if I start the game, I want to hear music.
|   2  | Ally  | yes | Grace |
| Weapon/Attack Sprite | As a player, if I attack, I want an indicator of where my hit box might be
 |  2  |  Grace  | yes | Grace |
| Health and Mana Sprite | As a player, when I load up the game, I want a health and mana bar to show me how much health/mana I have left
 |  2  |  Grace  | yes | Grace |
| Inventory Background |As a player, when I open up my inventory, I should see a custom UI that easily lets me see how much room I have
  |  2  |  Grace  | yes | Grace |
| Settings Background | As a player, when I open up the settings, I should see a custom UI that looks aesthetically pleasing
  | 2 | Grace|  yes | Grace |

---

## 4. Metrics

| | Points |
|---|---|
| Committed | 26 |
| Completed | 24 |
| Completion rate | 92.3% |

**Velocity history:**

| Sprint | Committed | Completed |
|--------|-----------|-----------|
| 1      |     5      |      3     |
| 2      |      18     |     16      |
| 3      |     26      |        24   |
| 4      |           |           |

**Burndown or board snapshot:** [*(Attach a screenshot or link)*](https://kommodo.ai/i/lPRcWWskooqyvZIzfYIa)

**What explains the difference between committed and completed?** Committed means that the code for each issue is put into the branch, but doesn't work. Completed means that the implementation of a specific issue is done.

---

## 5. Demo

*For each completed story, list the acceptance criteria and show that each one passed in the deployed build.*

*Presenter: be ready to explain and answer questions about every completed story, including work you didn't build.*

### Issue 1: Enemies
As a player, if I enter a dungeon, randomly generated enemies spawn in and move around
- [0 ]At least 3 unique enemies are randomly selected
- [0 ]Each enemy carries a "danger value" that determines how can appear at once
- [0 ]Each unique enemy type has different movement patterns
- [0 ]Create a centralized entity class to handle basic functions of all entities (including walls and player)
  
### Issue 2: Safe Area
As a player, when I start the game, I want to begin in an area without any enemies.
- [0]Player should start in the safe area
- [0]A door should be at the top of the screen that allows the player to enter the dungeon.
- [0]Safe area should have wall collisions so the player can't go out of bounds.

### Issue 3: Attacking
As a player, if I enter a dungeon full of enemies, I want the ability to fight back.
- [0 ]Touching an enemy decreases overall health (with a temporary window of invincibility).
- [0 ]If the attack button is pressed ('space key'), then enemies take damage in an area extending from the player.
- [0 ]Hitting an enemy should decrease enemy health.
- [0 ]If the player's health drops below zero, it should take them immediately back to the start screen.
- [0 ]If an enemy's health drops below zero, it should disappear from the field.

### Issue 4: Inventory
As a player, if I click the e button, I am given a menu to see what I have equipped.
- [0 ]'e' is the keybind to pull up inventory
- [0 ]Inventory button in the corner next to settings for a mouse option
- [0 ]Should be a 4x4 grid, with a weapon, spell, and armor slot on the side.

### Issue 5: Enemy Sprites
As a player, if I see an enemy, it should be distinct
- [0 ]Different sprites for each unique enemy
- [0 ]Should have a basic death indicator (like a static explosion)

### Issue 6: Sound
As a player, if I start the game, I want to hear music.
- [0 ]Find and play copyright free music
- [0 ]Implement the volume button so it adjusts the volume
- [0 ]Make a separate folder in src for sounds

### Issue 7: Weapon/Attack Sprite
As a player, if I attack, I want an indicator of where my hit box might be.
- [0 ]Create a generic weapon sprite.
- [0 ]Create a generic attack sprite to indicate movement (static).
- [0 ] Have it drawn on the screen whenever the attack key is pressed.

### Issue 8: Health and Mana Sprite
As a player, when I load up the game, I want a health and mana bar to show me how much health/mana I have left
- [0 ] Player should be given 3 hearts.
- [0 ] Each heart can be split into 2 (so a maximum of 6 health).
- [0] If the player takes damage, then the hearts decrease by how much damage was dealt (so three damage equals 1 and a half hearts)
- [0 ] Mana should be a static sprite for now.

### Issue 9: Inventory Background
As a player, when I open up my inventory, I should see a custom UI that easily lets me see how much room I have
- [0 ] 4x4 grid, with sword, spell, and armor slot.
- [0 ] Should have clear divisions between inventory slots.

### Issue 9: Settings Background
As a player, when I open up the settings, I should see a custom UI that looks aesthetically pleasing
- [0 ]Settings background should not affect buttons.
- [0 ] The settings text should still be visible.



## 6. Incomplete Work

*What happens to each item that is not done? Return it to the backlog and re-estimate it, even if the estimate stays the same. (Sprint 4: write "n/a")*

| Issue # | What remains | New estimate | Back in backlog? |
|---------|--------------|--------------|------------------|
| Background | As a player, when I start the game, I want to see a cool dungeon background     |   2  | Grace | [ ]    |
---

## 7. Stakeholder Feedback

*Record what the instructor said: what they liked, what should change, and any new priorities. (Sprint 4: write "n/a")*

Liked the music, happy about overcoming problems, polish gaps rather than add new things, make it showable.

---

## 8. Backlog Changes

*How did the backlog change in response to the feedback? (Sprint 4: write "n/a")*

**New stories added:** Dungeons, different maps, and safe area.

**Priorities changed:** None

**Stories removed:** None

**If no change was needed, why not?**

---

## 9. Quality

*Give the stakeholder an honest picture of the build's quality.*

**CI status on `production`:** passing

**Number of specs:** 2

**Known bugs in the deployed build:** 0 (we will be bug testing in the future).

---

## 10. Checklist

- [0 ] Demo given from the deployed GitHub Pages build
- [ 0] Demo given by one presenter, crediting the members who built each story
- [0 ] Release PR merged before the review begins
- [ 0] Every committed item marked Done or Not Done
- [ 0] Every item marked Done has all its acceptance criteria checked in section 5
- [0 ] Metrics filled in, with the committed/completed difference explained
- [ 0] Stakeholder feedback recorded (Sprint 4: n/a)
- [ 0] Backlog updated, or the reason no change was needed explained (Sprint 4: n/a)
- [ 0] Report committed to `scrum/review/` via pull request by 11:59 p.m. on the day of the review
