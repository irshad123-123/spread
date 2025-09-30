let cl = console.log;

const spread = document.getElementById('spread')

cl(spread)
let result = [...spread.innerHTML]
cl(result)
let result1 = result.map(f=>`<span>${f}</span>`)
cl(result1)