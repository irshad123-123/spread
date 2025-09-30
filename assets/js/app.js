let cl = console.log;

const spread = document.getElementById('spread')

let arr = [...spread.innerHTML]
cl(arr)
let result = arr.map(f=>`<span>${f}</span>`)
cl(result)
spread.innerHTML = result.join('')