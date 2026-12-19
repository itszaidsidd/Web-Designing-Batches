// const arr=[]

// arr.push({"india":89})
// arr.push({"chaina":87})

// console.log(obj)

const map=new Map()

map.set('india',89);
map.set('chaina',98);
map.set('usa',50);
map.set('pakistan',65);

console.log(map)

console.log(map.get('chaina'))

map.set('chaina',102)
console.log(map)

map.delete('pakistan')
console.log(map)

map.set() //add & update
map.get() // get
map.delete() //delete