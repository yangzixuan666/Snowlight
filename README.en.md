<p align="center">
  <a href="README.md">简体中文</a>　·　<strong>English</strong>
</p>

<h1 align="center">Snowlight · 雪光来信</h1>

<p align="center">Write a name and send a Christmas wish across the stars with four reindeer.</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowlight/"><strong>Watch the film</strong></a>　·　
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=write"><strong>Make a card</strong></a>　·　
  <a href="LICENSE">MIT license</a>
</p>

<p align="center">
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=tree"><img width="32%" src="docs/tree.jpg" alt="Play scene one, an ice-white Christmas tree made of starlight"></a>
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=sleigh"><img width="32%" src="sky.jpg" alt="Play scene two, a sleigh crossing a planet's glowing rim"></a>
  <a href="https://yangzixuan666.github.io/Snowlight/?scene=finale"><img width="32%" src="docs/finale.jpg" alt="Play scene three, Santa and a Christmas greeting under fireworks"></a>
</p>
<p align="center"><sub>Select any frame to start watching from that scene</sub></p>

**Snowlight** is a 38-second portrait Christmas card rendered in WebGL 2 and Canvas. A spark rises from the ice and spirals into a tree. The camera follows a sleigh through star trails until Santa appears above the snow with your message.

## Send a card

The interface is in Chinese. These labels will guide you through it.

1. Open the [card editor](https://yangzixuan666.github.io/Snowlight/?scene=write). Fill in **送给** (recipient), **署名** (sender) and **想说的话** (message). Both names are optional.
2. Select **生成专属贺卡** (create card), then **预览片尾** (preview the ending) to see your message in the final shot.
3. Open **分享贺卡** (share card) and copy the link, or choose **二维码海报** to make a portrait poster with a QR code. The recipient taps **拆开贺卡** to start the film.

**Privacy** · The card is encoded in the `#c=` fragment of the link. No database or sign-in is required. Anyone with the URL or QR code can read the message. The encoding offers no encryption, so keep sensitive information out of your card.

## Playback and export

| Control | What it does |
| --- | --- |
| Playback | Tap the scene to pause or resume. Drag the timeline to seek. On desktop, Space also works when the page body has focus. |
| Quality | Tap **4K 原画** to switch between 2160p, 1440p and 1080p or show live FPS. Device performance and screen refresh rate determine playback speed. |
| Frame-by-frame export | The quality menu offers MP4 export when the browser supports the requested WebCodecs configuration and file picker. The target is 2160 × 3840 at 240 fps, or 9,120 frames. |

This edition is silent. For export, use a compatible desktop browser, keep the tab in the foreground and allow at least 1 GB of free space. In-app browsers may omit export. If playback stutters, try 1080p.

## Run locally

Serve the files directly. No build step, package installation or API keys are required. The following example uses Git and Python 3.

```sh
git clone https://github.com/yangzixuan666/Snowlight.git
cd Snowlight
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) in a WebGL 2 browser. Cards made on localhost point back to localhost. Make the card on a public HTTPS deployment before sending it to someone else.

## Customize and deploy

| Feature | Starting point |
| --- | --- |
| Particles, camera movement and lettering | `Starlight.paint` and `loveLetters` in [winter.js](winter.js) |
| Star field, mountains and ice | `iceLandscape` in [night.js](night.js) |
| Default greeting, links and posters | `defaultNote`, `url` and `drawPoster` in [letter.js](letter.js) |
| Playback, quality and export | [index.html](index.html) and [encode.js](encode.js) |

Publish the repository root on a static host. For GitHub Pages, open **Settings → Pages**, choose **Deploy from a branch** and save `main` with `/ (root)`. If you host your own copy, update the demo URLs in both README files.

## License and credits

Snowlight's original code and assets are available under the [MIT license](LICENSE). Development included AI-assisted programming. The gallery uses frames rendered by Snowlight. The Chinese lettering is sampled from fonts on the viewer's device.

- Kazuhiko Arase's [QR Code Generator](qr.js) and Vanilagy's [mp4-muxer](mux.js) retain their [MIT notices](licenses.txt).
- The Great Vibes typeface is distributed under the [SIL Open Font License 1.1](OFL.txt).
