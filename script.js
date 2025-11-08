const fruit = "banana"
console.log(fruit[0])
console.log(fruit[fruit.length -1 ])




const word = "JavaScript"
console.log(word.substring(0, 4))
console.log(word.slice( -6))



const frukt = "apple"
const leterFirst = "a"
const leterLast = "e"

if(frukt.indexOf(leterFirst) === -1 ){
    console.log("Не подходит")
}
if(frukt.indexOf(leterLast) === -1){
    console.log("Не подходит")
}
else {
    console.log("Подходит")
}



