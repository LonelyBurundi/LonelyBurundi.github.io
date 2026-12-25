# lonelyburundi.github.io

An illustrated website about unconventional things to see and do in and around Bujumbura, Burundi.

- `index.html`: all the words. Each place is one `<article>`.
- `assets/scenes.js`: the drawings, one function per place.
- `assets/site.js`: scrolling, details panels and the trip list.
- `assets/style.css`: the look.

There is no build step. When a file in `assets` changes, raise its `?v=` number in `index.html`.
