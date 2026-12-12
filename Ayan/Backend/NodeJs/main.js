var slugify = require('slugify')

let x=slugify('some string') // some-string
console.log(x)

// if you prefer something other than '-' as separator
let y=slugify('some ^&^&^string', '_')  // some_string
console.log(y)