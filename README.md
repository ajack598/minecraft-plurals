# Plural Craft

A Minecraft-inspired browser spelling game for practising English plurals.

Players type the plural form of a singular noun and try to score as many points as possible in 90 seconds. The game saves high scores on the same device and browser using `localStorage`.

## Files

This is the flat GitHub version, with no folders required:

```text
index.html
app.js
styles.css
words.js
README.md
LICENSE
.gitignore
```

## How to play

1. Enter a player name.
2. Press **Start 90-second challenge**.
3. Read the singular word.
4. Type the plural.
5. Press **Craft** or hit Enter.
6. Keep answering until the timer ends.

## Scoring

- Correct answer: 10 points
- Streak bonus: +3 points for each extra answer in the current streak
- Maximum streak bonus: +30 points
- Wrong answer resets the streak
- The game continues until the 90-second timer ends

## Plural patterns included

The word bank includes a mix of easier and trickier plurals:

- regular plurals adding `-s`
- `-es` endings, such as boxes, wishes, classes
- consonant + `y` changing to `-ies`
- vowel + `y` adding `-s`
- `f` / `fe` changing to `-ves`
- exceptions such as chiefs and roofs
- irregular plurals such as children, mice, teeth
- no-change plurals such as sheep and deer
- tricky forms such as quizzes

## GitHub Pages

Upload all files to the root of a GitHub repository, then publish using GitHub Pages:

1. Open the repository settings.
2. Go to **Pages**.
3. Source: **Deploy from a branch**.
4. Branch: **main**.
5. Folder: **/ root**.
6. Save.

Your game should appear at:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

## Results tracking

Scores are stored locally in the browser. They are not shared between different devices, browsers, or user profiles. Clearing browser data will remove saved scores.
