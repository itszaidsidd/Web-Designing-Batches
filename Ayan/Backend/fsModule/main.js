import fs from 'fs/promises'

let x=await fs.readFile('abc.txt');

console.log(x.toString())