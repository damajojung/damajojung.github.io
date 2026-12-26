# damajojung.github.io

My personal website.

## Signs for the welcome page

| Sign | Reading | Meaning | Image name | Used now |
|---|---|---|---|---|
| ● | circle | A reminder to always commit fully to something | `circle` | Yes |
| 成長 | seichō | Growth, including personal growth | `growth` | |
| 道 | dō / michi | The way or path, as in karate-dō | `way` | |
| 改善 | kaizen | Continuous improvement | `kaizen` | |
| 初心 | shoshin | Beginner's mind | `shoshin` | |

Each sign has two files in the `images` folder: `-black.svg` for light mode and `-white.svg` for dark mode.

### How to change the sign

In `index.html`, find the two `<img>` lines and replace the image name in both. For example, for 初心:

```html
<img class="only-light" src="images/shoshin-black.svg" alt="初心 (beginner's mind)">
<img class="only-dark" src="images/shoshin-white.svg" alt="初心 (beginner's mind)">
```

道 is a single character, so it looks bigger than the others. To make it smaller, change `height: 40vmin` under `.home img` in `css/style.css`, for example to `25vmin`.

The Japanese signs are drawn with the free font [Yuji Boku](https://fonts.google.com/specimen/Yuji+Boku) (SIL Open Font License).
