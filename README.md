# Foxy Woods

[Play Foxy Woods](https://rickyclegg.github.io/foxy-woods/)

Jump over fallen logs and duck under creatures. Hold a jump to clear wider piles. Finish each distance and press Start to continue with three fresh hearts. The run clock stops during pauses and as soon as Fox finishes each stage, before the walk off screen.

1. **Sunny Glade · 320 m** — wildflowers, butterflies and a blue jay
2. **Golden Autumn · 370 m** — golden trees, swirling leaves and an owl
3. **Frosty Pines · 410 m** — snow-covered pines and a swooping crow
4. **Haunted Woods · 450 m** — ghosts, web-covered logs and a spider hanging from silk
5. **Firefly Woods · 490 m** — glowing mushrooms, dancing fireflies and a fairy
6. **Christmas Woods · 530 m** — twinkling lights and flying reindeer. Santa greets Fox at the finish.

The top counter shows metres left in the level. Jump for three apples per stage. Each makes Fox 50% faster for 10 seconds, saving up to five seconds on the way to the finish. The full course is 2,570 m. Try to beat your fastest finish.

| Action | Mouse | Keyboard | Touch |
| --- | --- | --- | --- |
| Jump | Click | Space or Up | Tap |
| Duck | Scroll down | Down | Swipe down |
| Pause or resume | Pause or Resume button | Escape | Pause or Resume button |

## Play locally

From the repository root run `python3 -m http.server 8000 --bind 127.0.0.1` and open [Foxy Woods](http://127.0.0.1:8000/). Use a web server because the game loads JavaScript modules. There are no packages to install.

## GitHub Pages

Push the game to `main`. In GitHub Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The expected URL is [rickyclegg.github.io/foxy-woods/](https://rickyclegg.github.io/foxy-woods/). No build command is needed.

The artwork and scripts load from relative paths. The best distance and fastest finish are stored locally in the browser. The game still works if storage is unavailable.

## Credits

Original SVG sprites and illustrated scenery made for Foxy Woods. [Fredoka](https://github.com/hafontia/Fredoka-One) is bundled under the [SIL Open Font License](art/OFL.txt).
