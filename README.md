# Save the Sick Earth

A small browser game starring Yeonu and Woohyun, with drawings by Yeonu.
The Earth is sick because there is too much trash. Pick it up across five stages
(park, beach, forest, city, riverside) and watch the Earth's face get better.

## How to play

- **Solo play**: arrow keys or W A S D. On a phone or tablet, touch and hold where you want to walk.
- **Dual play**: Yeonu uses the arrow keys, Woohyun uses W A S D. On a touch screen,
  Woohyun drags on the left half and Yeonu on the right half.
- **Score**: 10 points per piece of trash, plus 5 per second left and 20 per heart left on every stage cleared.
- **Blue outline** = trash to pick up. **Green** = good (recycling bin friend, umbrella, heart).
  **Red** = bad (trash monster, smog, acid rain).

## Put it online with GitHub Pages

1. Create a new public repository on GitHub and upload every file in this folder
   (keep `index.html` at the top level, next to the `.png` files).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main`
   branch and the `/ (root)` folder, then save.
4. After a minute or two the game is live at `https://<your-username>.github.io/<repository-name>/`.

## Shared record board (optional)

Without this step the record board still works, but each phone or computer only sees its own records.
To let everyone who plays from your GitHub link share one board, connect a Google Sheet:

1. Create a new Google Sheet. Open **Extensions → Apps Script**, delete what is there,
   and paste in the whole of `Code.gs` from this folder. Save.
2. Click **Deploy → New deployment**, choose type **Web app**, set **Execute as: Me**
   and **Who has access: Anyone**, then deploy and approve the permission prompt.
3. Copy the web-app address (it starts with `https://script.google.com/` and ends in `/exec`).
4. In `index.html`, find the line `const SHEET_URL="";` and paste the address between the quotes.
   Commit the change to GitHub.

Records then appear as rows in the sheet (time, nickname, score, mode, stage).
To remove a record, delete its row. `Code.gs` does not need to be uploaded to GitHub.

Good to know: players type a nickname of up to 10 characters that everyone can see,
and because the game runs in the browser a determined person could send a made-up score.

The game is plain HTML, JavaScript and images, so there is nothing to build or install.
It loads one handwriting font (Gaegu) from Google Fonts and falls back to a system font offline.
