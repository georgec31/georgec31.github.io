# Crossword files

Each crossword is one file here, e.g. `standard-28.js`, holding:

```js
CROSSWORD({
 "id": "standard-28",                 // same as the file name, without .js
 "title": "Standard Series #28",
 "setter": "",                         // optional
 "grid": [                             // one string per row, top first
  "HAVEKITTENS###D",                   // "#" = black square
  "O#A#N#I#A#I#S#O",                   // letters = the solution (gives Check / Reveal)
  "..."                                // or "." for every white square if there's no solution
 ],
 "bars": [],                           // barred grids only: [row, col, "l" or "t"], counted from 0,
                                       // a thick line on the left / top edge of that square
 "across": [
  { "n": 1, "clue": "<i>She</i> does this and gets upset", "enum": "4,7" },
  { "n": 15, "label": "15/19", "clue": "A linked clue", "enum": "7,7" }
 ],
 "down": [
  { "n": 19, "clue": "See 15", "enum": "" }
 ]
});
```

- Squares are numbered automatically, the usual way, so the grid has no numbers in it.
- `clue` is the clue without its number or length; `<i>…</i>` is the only formatting.
- `enum` is the length as printed, e.g. `"7"`, `"4,3"`, `"5-4"`.
- Linked clues: give the first number as `n` and the printed numbers as `label`.

## Adding one to George's crosswords

1. Make the file: in the newspaper, use **Make** and then **Copy as a site file**, or **Upload and solve** for a puzzle
   from an image (its JSON goes in `CROSSWORD(...)`).
2. Save it here as `<id>.js`.
3. Add a link to the newspaper text in `books.js`, e.g. `[#28](crossword:standard-28)`.
