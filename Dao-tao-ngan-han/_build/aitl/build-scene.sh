#!/bin/sh
# usage: build-scene.sh <folder with node_modules/three + esbuild>
cd "$(dirname "$0")" && NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" scene.src.js --bundle --minify --format=iife --legal-comments=none --banner:js='/* PSO AI Transformation scenes. Includes three.js 0.188, MIT, threejs.org */' --outfile=../../assets/aitl/scene.js
