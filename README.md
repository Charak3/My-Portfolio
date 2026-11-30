# Charak Madhav Karle portfolio

## Add your intro video

Save the intro video in this folder as **`intro.mp4`**. The portfolio loads it
automatically when the page opens. The spoken audio is provided as
`intro-audio.wav` for browser compatibility.

The video player also supports drag-and-drop for a temporary local preview. To
make the video and voice available to other visitors after deployment, include
both `intro.mp4` and `intro-audio.wav` alongside `index.html`. If no
`intro.mp4` is present, the page switches to its holographic fallback instead
of showing a broken video.

## Preview locally

Run a static server from the project folder:

```powershell
python -m http.server 4173 --directory .\portfolio
```

Then open <http://127.0.0.1:4173/>.
