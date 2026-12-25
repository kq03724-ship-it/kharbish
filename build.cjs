const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8');const F='node_modules/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-';
const U={arabic:'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC',latin:'U+0000-00FF,U+2000-206F'};
const fonts=['arabic','latin'].flatMap(s=>[600,800].map(w=>`@font-face{font-family:Baloo;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(F+s+'-'+w+'-normal.woff2','base64')}) format("woff2");unicode-range:${U[s]}}`)).join('\n');
let h=r('src/index.src.html').replace('/*FONTS*/',()=>fonts).replace('/*MQTT*/',()=>r('node_modules/mqtt/dist/mqtt.min.js').replace(/<\/script/gi,'<\\/script')).replace('/*WORDS*/',()=>r('src/words.js'));
fs.writeFileSync('index.html',h);
console.log("built index.html",h.length)
