[f]=(s=require("fs")).readdirSync("/input")
s.writeFileSync("/output/"+f.slice(0,-2)+"out",(s.readFileSync("/input/"+f)+"").replace(/^.+\n|(.)\1*/g,(a,b)=>b?a.length+b:""))
