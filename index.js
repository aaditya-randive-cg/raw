console.log("aazz")
let a=document.getElementsByClassName("btn1")
console.log(a)
let b=document.querySelector("button")
console.log(b)
b.innerHTML='aazz'
let c=document.getElementsByClassName("btn1")
let d=document.getElementById("az")
console.log(d)
d.addEventListener("click",func)
function func(){
    d.style.backgroundColor="black"
    c[1].style.backgroundColor="pink"
    c[1].innerHTML="az"
}
let e=document.getElementById("bt")
e.addEventListener("click",change)
function change(){
    let a=Math.floor(Math.random()*255)
    let b=Math.floor(Math.random()*255)
    let c=Math.floor(Math.random()*256)
    document.body.style.backgroundColor=`rgb(${a},${b},${c})`
}
let f=Math.random();
console.log(e)

let inp=document.getElementById("inp")
inp.addEventListener("keydown",key)
console.log(inp)
function key(g){
    if(g.key=="s"){
        let a=Math.floor(Math.random()*256)
        let b=Math.floor(Math.random()*256)
        let c=Math.floor(Math.random()*256)
        document.body.style.backgroundColor=`rgb(${a},${b},${c})`
    }
}

l
// let inp=document.getElementById("aazz")
// inp.addEventListener("c",fun)
// let cout=document.getElementById("co")
// function fun(){
//     console.log(e.target.values)
//     continue 
// }