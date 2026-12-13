# A Little Birthday Magic — Website

A responsive, romantic birthday website built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Run it
1. Extract the ZIP folder.
2. Open `index.html` in a browser. For best results, use a local server such as VS Code Live Server.
3. Replace the placeholder name and photos, and add your music file.

## Personalize the website
- Open `js/main.js` and change:
  - `FRIEND_NAME`
  - `FRIEND_NICKNAME`
  - `SONG_TITLE`
- In `index.html`, replace the sample photo URLs in the gallery with your own images.
- Place your main portrait at `assets/images/hero-photo.jpg` and update the hero `<img>` source if desired.
- Add a song you own or have permission to use at `assets/audio/birthday-song.mp3`.
- Edit the letter text in the `#letterBody` section of `index.html`.
- Change colors and spacing in `css/style.css` under `:root`.

## Photo gallery
The page includes six sample images as layout examples. Duplicate a `.memory-card` block in `index.html` to add more images (10–15 recommended). Update its `data-full`, thumbnail `src`, `alt`, and caption.

## Music
The player intentionally does not autoplay. Browsers generally require a user interaction before audio can start. If no audio file is present, the player displays a friendly setup message.

## Dependencies
- Bootstrap 5.3.3 (CDN)
- Bootstrap Icons 1.11.3 (CDN)
- Google Fonts (CDN)

Internet access is needed for CDN assets and the sample Unsplash photos. For an offline site, download/replace these assets locally and use local font files.
