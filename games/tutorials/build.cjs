// Build with Node 20+ and esbuild@0.25.12, react@19.2.3, react-dom@19.2.3.
const {readFileSync,copyFileSync}=require('node:fs');
const path=require('node:path');
const root=__dirname;
require('esbuild').buildSync({absWorkingDir:root,nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),entryPoints:['src/main.tsx'],outfile:'tutorials.js',bundle:true,minify:true,legalComments:'inline',target:['safari16','chrome100'],define:{'process.env.NODE_ENV':'"production"','ELAFTUTORIAL_CHESS_LICENSE':JSON.stringify(readFileSync(path.join(root,'src/chess-license.txt'),'utf8'))}});
copyFileSync(path.join(root,'src/style.css'),path.join(root,'tutorials.css'));
