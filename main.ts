import f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],a=f.readFileSync(i+'/'+n,'utf8').slice(0,-1).split('\n'),k=s=>s.split('\t')[1].replace(/\d+/g,d=>d.replace(/^0+/,'').padStart(99,0))
a.sort((x,y)=>(k(x)>k(y))-(k(x)<k(y)))
f.writeFileSync(o+'/'+n.slice(0,-3)+'.out',a.join('\n')+'\n')
