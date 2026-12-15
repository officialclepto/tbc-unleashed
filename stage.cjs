const fs=require("fs");fs.mkdirSync("www",{recursive:true});for(const f of ["index.html","model.js","cast.js","flight.js","game.js","home.webp","logo.webp"])fs.copyFileSync(f,"www/"+f)
