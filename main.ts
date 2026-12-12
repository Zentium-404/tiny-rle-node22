r=require("fs"),n=r.readdirSync("/input")[0]
r.writeFileSync("/output/"+n.slice(0,-3)+".out",(r.readFileSync("/input/"+n)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
