# Dino Defenders

Dino Defenders is a browser-based tower defense game designed to help third graders build a strong foundation in math. Kids practice multiplication and division as they earn gems, build a squad of dinosaurs or unicorns, and protect a nest of eggs.

The game pauses for each question so kids can work at their own pace. Visual hints show how to count equal groups, and division clues help kids use multiplication facts they already know. For example, knowing that 4 × 6 = 24 helps them solve 24 ÷ 4 = 6.

![Dino Defenders game](docs/preview.png)

## Play

[Open the hosted game](https://multiply-meadow-kids.alexbaben.chatgpt.site/). The hosted version currently requires the owner's ChatGPT account.

## Run locally

The game is a static HTML/CSS/JavaScript application with no package installation or build step. Use a local web server because the game uses JavaScript modules.

From the repository root, with Python 3 installed:

```sh
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173/> in a modern browser. Stop the server with Ctrl+C.

## Game features

Choose Dinosaurs or Unicorns in the Theme selector. Switching themes preserves the current adventure and reward allowance.

- Multiplication gets harder every two waves: Starter, Explorer, Challenger, then Master. Available focus tables change with the stage. Division restarts with simple whole-number answers and progresses to harder facts.
- Sixteen waves: eight multiplication waves followed by eight division waves, with chapter bosses in waves 8 and 16.
- Leaf launcher, frost raptor, and boulder rex defenders, each with upgrades.
- Correct answers earn 30 gems. Bonus earning is limited to two questions per wave, plus one start-question reward per wave. Wrong answers never cost eggs or gems.
- Questions pause the adventure so children can think without a timer.
- Visual equal-group and skip-counting hints.
- Interactive regrouping: change the split by tapping rows or using +/−.
- Shortcuts using doubles, subtracting from ten, and swapping factors.
- Responsive desktop/phone controls, optional sound, pause/resume, and replay.

## Checks

With Node.js 18 or newer installed:

```sh
node check.mjs
node check-shortcuts.mjs
```

The checks cover generated questions, purchase safeguards, wave completion, victory/loss, route geometry, and shortcut arithmetic across tables 1–12. Browser interactions and mobile layout were also checked before this import.

## Source layout

- `dist/index.html` — game interface.
- `dist/style.css` — layout, dinosaur theme, and learning panels.
- `dist/app.mjs` — browser interactions, animation, sound, and question dialogs.
- `dist/core.mjs` — waves, defenses, route geometry, and question generation.
- `dist/shortcuts.mjs` — visual regrouping and multiplication strategies.
- `dist/assets/` — active dinosaur and jungle artwork, generated with OpenAI Image Gen.
- `check.mjs` / `check-shortcuts.mjs` — arithmetic and game-model checks.

Editing this repository does not automatically publish changes to the hosted game.

Later waves add fast runners, armored enemies, and a final-wave boss. Enemy count, health, speed, and spawn frequency increase each wave. Bonus answers and start-question rewards are tracked separately, so reopening a solved question cannot farm rewards.

## Division chapter and movement

After multiplication wave 8, defenders evolve into armored dinosaurs or winged unicorn guardians with stronger attacks and new artwork. Towers and gems carry over. A one-time checkpoint awards 100 gems and restores up to three lives (maximum ten). Elite defenders unlock levels 4 and 5, with upgrades costing 60 gems. Win after division wave 8 (overall wave 16).

Division questions use exact whole-number answers. The Division Detective explains inverse multiplication and splitting the dividend into divisible parts. Reward limits continue separately for each of the sixteen waves.

Defenders bob or float and recoil when attacking; enemies stride or hover along the trail; shots travel toward targets. Motion pauses with questions and game pause, and respects the system reduced-motion preference.

### Player records
Nickname profiles store question history in this browser's localStorage (not synced between devices). Records survive reloads and new games. Switching players starts a fresh campaign. Each question records guesses, hints/shortcuts, operation, wave, date, and active seconds; hidden-tab time is excluded and there is no time penalty. Average time includes completed questions only; accuracy is correct guesses divided by all guesses. Closing a question records it as unfinished. The Records screen offers a full JSON download and shows the latest 50 questions. Storage failures display a download reminder.

Run `node check-records.mjs` to check timing, profile isolation, persistence and statistics.
