# Dino Defenders

A browser tower-defense game for children learning multiplication. Build a dinosaur squad, protect an egg nest, and earn gems by solving times-table questions.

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

- Multiplication gets harder every two waves: Starter, Explorer, Challenger, then Master. Available focus tables change with the stage.
- Eight increasingly difficult waves of dinosaur intruders, with an egg nest to protect.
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
