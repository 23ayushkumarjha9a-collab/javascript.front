// let score="33abc"
// let score=null
let score=undefined//output will be similar to 33abc.

// console.log(typeof score);//object for null
// console.log(typeof(score));//object for null
// score is in string but we want to use it as number so we use Number(score).
let valueInNumber=Number(score)//0 for null

// console.log(typeof valueInNumber)//number even for null
// console.log(valueInNumber)//0 for null
/*
33abc was also converted from
string to number but if we check the value
it came out to be NaN so be careful
while using this feature.
*/

//strings give out NaN when converted to number. but type of NaN is number.
let isloggedIn = "ayush"

let booleanisloggedIn=Boolean(isloggedIn)
console.log(typeof booleanisloggedIn)
console.log(booleanisloggedIn)