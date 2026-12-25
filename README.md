# Kharbish (خربش وخمّن)

Arabic two-player online drawing and guessing game. One plays by drawing, the other guesses, then they swap.

- Play: https://kq03724-ship-it.github.io/kharbish/
- Edit `src/index.src.html` (page and game) or `src/words.js` (word list), then run `npm install && npm run build` to rebuild `index.html`.
- Players connect through two free public MQTT relays (EMQX and HiveMQ). Messages are encrypted with the room code, which is light protection only. There is no database and no accounts.
- Uses MQTT.js (MIT) and the Baloo Bhaijaan 2 font (OFL).
