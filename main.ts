r=require("fs"),[n]=r.readdirSync("/input")
r.writeFileSync("/output/"+n.slice(0,-2)+"out",(r.readFileSync("/input/"+n)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
