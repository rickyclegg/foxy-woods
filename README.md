# Foxy Woods

[Play Foxy Woods](https://rickyclegg.github.io/foxy-woods/)

Jump over fallen logs and duck under flying creatures. Watch for pairs, triples and stacked logs. Survive one minute in each of the five levels to win. Press Start after each level to continue with three fresh hearts. Hold a jump a little longer to stay in the air. Pausing stops the countdown.

1. **Sunny Glade** — wildflowers, butterflies and a blue jay
2. **Golden Autumn** — golden trees, swirling leaves and an owl
3. **Frosty Pines** — snow-covered pines and a swooping crow
4. **Sunset Sands** — rolling dunes, flowering cacti and a bat
5. **Firefly Woods** — glowing mushrooms, dancing fireflies and a fairy

Jump for one apple per level to run 20% faster for 10 seconds. The total distance across all five levels is your score. Boost metres are included in that total, and your best score is saved on this device.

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
