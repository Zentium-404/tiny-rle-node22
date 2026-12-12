r=require("fs"),n=r.readdirSync("/input")
r.writeFileSync("/output/"+n,(r.readFileSync("/input/"+n)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
