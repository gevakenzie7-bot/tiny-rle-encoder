let f=require('fs'),i=f.readdirSync('/input')[0],t=f.readFileSync('/input/'+i)+'';f.writeFileSync('/output/'+i.slice(0,-2)+'out',t.replace(/^.*\n|(.)\1*/g,(m,c)=>m.length+c||''))
// v2
