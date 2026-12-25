# AI Transformation - three.js scenes

`scene.src.js` + `brain-data.js` → `Dao-tao-ngan-han/assets/aitl/scene.js` (one classic script, three.js 0.188 included, MIT).

    npm i three@0.188 esbuild        # in any folder outside the site
    NODE_PATH=<that folder>/node_modules <that folder>/node_modules/.bin/esbuild scene.src.js --bundle --minify --format=iife --legal-comments=none --outfile=../../assets/aitl/scene.js

`brain-gen.mjs` writes `brain-data.js` (shape of the brain, only needed when the shape changes).
