# Foxy Woods

Run through an autumn forest, jump over fallen logs and duck under hanging ones. Each bump costs a heart. Try to beat your best distance before you lose all three.

| Action | Mouse | Keyboard | Touch |
| --- | --- | --- | --- |
| Jump | Click | Space or Up | Tap |
| Duck | Scroll down | Down | Swipe down |
| Pause or resume | Pause or Resume button | Escape | Pause or Resume button |

## Play locally

From the repository root run `python3 -m http.server 8000 --bind 127.0.0.1` and open [Foxy Woods](http://127.0.0.1:8000/). Use a web server because the game loads JavaScript modules. There are no packages to install.

## GitHub Pages

Push the game to `main`. In GitHub Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The expected URL is [rickyclegg.github.io/foxy-woods/](https://rickyclegg.github.io/foxy-woods/). No build command is needed.

The artwork and scripts load from relative paths. The best distance is stored locally in the browser. The game still works if storage is unavailable.

## Credits

Original SVG sprites and illustrated scenery made for Foxy Woods. [Fredoka](https://github.com/hafontia/Fredoka-One) is bundled under the [SIL Open Font License](art/OFL.txt).
