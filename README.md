# Kharbish (خربش وخمّن)

Two Arabic two-player online games in one room: drawing and guessing, and X and O.

- Play: https://kharbish.netlify.app/
- Edit `src/index.src.html` (page and game) or `src/words.js` (word list), then run `npm install && npm run build` to rebuild `index.html`.
- Players connect through three free public MQTT relays (shiftr.io, EMQX and HiveMQ). Messages are encrypted with the room code, which is light protection only. There is no database and no accounts.
- Uses MQTT.js (MIT) and the Baloo Bhaijaan 2 font (OFL).
