// //permitive type stored byvale
// let a=10
// let b=a
// b=15
// console.log(a)
//non permitive type stored referen
// let a={
//     age:1
// }
// let b=a
// b.age=4
// console.log(a)
// let a=[1,2,3]
// let b=a
// b[1]=4
// console.log(a)
// var students1={
//     name:"arvind",
//     age:1
// }
// var studetns2=students1
// studetns2["mobile phone"]=123456789
// console.log(students1)
// let car1={
//     name:"tesla"
// }
// let car2=car1
// car2["roadster"]="14"
// console.log(car1)
// let a=["one"]
// let b=a
// b[1]="two"
// console.log(a)



//copy
// let s1={
//     name:"gutam"
// }
// let s2={}
// s2.name="gutam"
// console.log(s1)

let s1={
    name:"gutam"
}
let s2={...s1}
s2.name="aazz"
console.log(s1)