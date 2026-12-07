// let numbers = [10, 20, 30, 40]
// numbers[1]=99
// console.log(numbers)

// let numbers = [10, 20, 30]
// numbers.push(40)
// console.log(numbers)

// let numbers = [10, 20, 30, 40, 50]
// numbers.pop()
// console.log(numbers)

// let numbers = [20, 30, 40, 50]
// numbers.unshift(10)
// console.log(numbers)

// let fruits = ["Apple", "Mango", "Banana", "Orange"]
// fruits.shift()
// console.log(fruits)

// let numbers = [10, 20, 30, 40, 50]
// console.log(numbers.includes(30))

// let numbers = [10, 20, 30, 40, 50]
// console.log(numbers.indexOf(40))

// let fruits = ["Apple", "Mango", "Banana"]
// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i])
// }

// let numbers=[5,10,15,20]
// let sum=0
// for(let i=0;i<numbers.length;i++){
//     sum=sum+numbers[i]
// }console.log(sum)

// let numbers = [15, 80, 25, 90, 40]
// let largest=0
// for(let i=0;i<numbers.length;i++){
//     if(largest<numbers[i]){
//         largest=numbers[i]
//     }
// }console.log(largest)

// let numbers=[45,12,80,3,25]
// let smallest=numbers[0]
// for(let i=0;i<numbers.length;i++){
//     if(smallest>numbers[i]){
//         smallest=numbers[i]
//     }
// }console.log(smallest)

// let numbers=[2,5,8,11,14,17,20]
// let count=0
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]%2==0){
//         count=count+1
//     }
// }console.log(count)

// let numbers=[3,6,9,12,15,18,21]
// let sum=0
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]%2==1)
//     sum=sum+1
// }console.log(sum)

// let numbers=[5,10,15,20]
// let double=[]
// for(let i=0;i<numbers.length;i++){
//     double.push(numbers[i]*2)
// }console.log(double)

// let numbers=[3,5,7,9]
// for(let i=0;i<numbers.length;i++){
//     numbers[i]=numbers[i]*2
// }console.log(numbers)

// let numbers=[2,4,6,8]
// for(let i=0;i<numbers.length;i++){
//     numbers[i]=numbers[i]*3
// }console.log(numbers)

// let numbers=[5,10,15,20,25]
// let isPresent=false
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]===20){
//         isPresent=true
//         break
//     }
// }if(isPresent===true){
//     console.log("present")
// }else{
//     console.log("not present")
// }

// let numbers=[5,10,5,20,5,30,10]
// let count=0
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]==5){
//         count=count+1
//     }
// }console.log(count)

// let numbers=[10,20,30,40,50]
// for(let i=numbers.length-1;i>=0;i--){
//     console.log(numbers[i])
// }

// let numbers=[5,10,15,20,25]
// let arr=[]
// for(let i=numbers.length-1;i>=0;i--){
//     arr.push(numbers[i])
// }console.log(arr)

// let numbers=[5, 90, 40, 70, 20]
// let Largest=0
// let secondLargest=0
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]>Largest){
//         secondLargest=Largest
//         Largest=numbers[i]
//     }else if (numbers[i]<Largest && numbers[i]>secondLargest){
//         secondLargest=Largest
//         Largest=numbers[i]
//     }
// }console.log(secondLargest)

// let numbers=[10,20,10,30,20,40]
// let unique=[]
// for(let i=0;i<numbers.length;i++){
//     if(!unique.includes(numbers[i])){
//         unique.push(numbers[i])
//     }
// }console.log(unique)

// let arr1=[10,20,30,40]
// let arr2=[20,40,50,60]
// let arrr=[]
// for(let i=0;i<arr2.length;i++){
//     if(arr1.includes(arr2[i])){
//         arrr.push(arr2[i])
//     }
// }console.log(arrr)


// let numbers = [5, 10, 5, 20, 5, 30, 10]
// let count=0
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]===5){
//         count=count+1
//     }
// }console.log(count)


// let numbers = [5, 10, 5, 20, 5, 30, 10]
// let count=0
// for(let i=0;i<numbers.length;i++){
//    if(numbers[i]==10){
//      count=count+1
//    }
// }console.log(count)

// let numbers=[10,20,30,40]
// let copy=[]
// for(let i=0;i<numbers.length;i++){
//     copy.push(numbers[i])
// }console.log(copy)


// let numbers = [10, 20, 30, 40, 50]
// let copy=[]
// for(let i=numbers.length-1;i>=0;i--){
//     copy.push(numbers[i])
// }console.log(copy)


// let arr1 = [10, 20, 30, 40]
// let arr2 = [20, 40, 50, 60]
// let arrr=[]
// for(let i=0;i<arr1.length;i++){
//     if(!arr2.includes(arr1[i])){
//         arrr.push(arr1[i])
//     }
// }console.log(arrr)

// let arr1 = [10, 20, 30]
// let arr2 = [30, 20, 10]
// let isEqual=false
// for(let i=0;i<arr2.length;i++){
//     if(arr1.includes(arr2[i])   && arr1.length===arr2.length){
//         isEqual=true
//     }
// }
// if(isEqual===true){
//     console.log("Arrays are equal")
// }else{
//     console.log("not equal")
// }


// let arr1 = [10, 20, 30]
// let arr2 = [30, 20, 10]
// let isEqual=true
// for(let i=0;i<arr2.length;i++){
//     if(arr2[i]===arr1[i]  || (arr1.length===arr2.length)){
//         isEqual=false        
//     }
// }if(isEqual===true){
//     console.log("Array are equal")
// }else{
//     console.log("not equal array")
// }



// let arr1=[10,20,30]
// let arr2=[10,20,40]
// let isEqual=false
// for(let i=0;i<arr2.length;i++){
//     if(arr1[i]===arr2[i] && arr1.length==arr2.length){
//     isEqual=true
// }
// }if(isEqual===false){
//     console.log("not array")
// }else{
//     console.log("not equal")
// }


// let arr1=[10,20,30]
// let arr2=[10,20,40]
// let isEqual=true
// for(let i=0;i<arr2.length;i++){
//     if(arr1[i]!==arr2[i] || arr1.length!==arr2.length){
//     isEqual=false
// }
// }if(isEqual===true){
//     console.log("Array equal")
// }else{
//     console.log("not equal")
// }


// let word = "JAVASCRIPT";

// console.log(word.slice(-3));
// console.log(word.substring(-3));

// let word="hello"
// let string=""
// for(let i=word.length-1;i>=0;i--){
//     string=string+word[i]
// }
// console.log(string)

// let word="education"
// let count=0
// for(let i=word.length-1;i>=0;i--){
//     if("aeiou".includes(word[i])){
//         count=count+1
//     }
// }console.log(count)

// let word="javascript"
// let count=0
// for(i=0;i<word.length;i++){
//     if(!"aeiou".includes(word[i])){
//         count=count+1
//     }
// }console.log(count)

// let word="hello world javascript"
// let string=""
// for(let i=0;i<word.length;i++){
//     if(word[i]!==" "){
//         string=string+word[i]
//     }
// }console.log(string)

// let word="I love javascript programming"
// word=word.split(" ")
// let long=[]
// for(i=word.length-1;i>=0;i--){
//     if(word[i].length>long.length){
//         long=word[i]
//     }
// }console.log(long)

// let word="programming"
// let count=0
// for(let i=0;i<word.length;i++){
//     if(word[i]==="m"){
//         count=count+1
//     }
// }console.log(count)


// let word="madam"
// let string=""
// for(let i=word.length-1;i>=0;i--){
//     string=string+word[i]
// }if(string===word){
//     console.log("Palidrome")
// }else{
//     console.log("not palindrome")
// }

// let word="programming"
// let count=""
// for(let i=0;i<word.length;i++){
//     for(let j=i+1;j<word.length;j++){
//         if(word[i]===word[j]){
//             count=count+word[i]
//         }
//         break
// }
// }console.log(count)

// let word="banana"
// let string=""
// for(let i=0;i<word.length;i++){
//     if(!string.includes(word[i])){
//         string=string+word[i]
//     }
// }console.log(string)

// let word="hello"
// let string=""
// for(let i=0;i<word.length;i++){
//     for(let j=i+1;j<word.length;j++){
//         if(word[i]===word[j]){
//             string=string+word[i]
//         }
//     }
// }console.log(string)


// let numbers = [2, 4, 6];

// for (let i = 0; i <numbers.length; i++) {
//     numbers[i]=numbers[i] * 2
// }console.log(numbers)

// let numbers=[10,20,30,40]
// let isTrue=false
// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]===10){
//         isTrue=true
//     }
// }if(isTrue===true){
//     console.log("is ")
// }else{
//     console.log("no")
// }

// let number=[10,20,30,40,50]
// for(let i=number.length;i>=0;i--){
//     number.push(number[i])
// }console.log(number)


// for (let i = 1; i <= 4; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write("*");
//     }
//     console.log();
// }

// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// console.log(matrix.length);    // 3
// console.log(matrix[1].length); // 3

// const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg+total);
// }

// const arr = [10, 20, 30];
// console.log(arr[3]);

// let arr = [10, 20, 30];
// arr[arr.length] = 40;

// let arr=[1,2,3,4,5]
// let height=0
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>height){
//         height=arr[i]
//     }
// }console.log(height)

// llet 

// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         // console.log(studentMarks[j])
//         total += studentMarks[j];
//     }
//     // console.log(studentName, total)
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Avearge :", avg );
//     // console.log(studentName, studentMarks)
// }


// // Loop through each student
// // Calculate total and average
// // Print:
// //     Name: ______
// //     Marks: __ __ __
// //     Total: __
// //     Average: __

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];

// for(let i=0;i<attendance.length;i++){
//    let studentName=attendance[i][0]
//    let studentAttendence=attendance[i][1]
//    let c1=0
//    let c2=0
//    for(let j=0;j<attendance.length;j++){
//     studentAttendence[j]=="p" ? c1=c1+1  :  c2=c2+1
//    }
// }

// const arr=[10,20,30]
// arr.unshift(-5)
// arr.unshift(-6)
// console.log(arr)

// let arr=["city1","city2","city3","city4"]
// arr.shift()
// console.log(arr)

// let arr=["data1","dta2","data3","data4"]
// arr.shift()
// console.log(arr)
// arr.pop()
// console.log(arr)

// let arr=[1,2,3,4]
// console.log(arr)
// arr.reverse()
// console.log(arr)

// let arr=[2,5,3,2,10]
// arr.sort(function (a,b){
//     return a-b
// })
// console.log(arr)

// let arr=[1,2,3,7,5,6]
// arr.sort()
// console.log(arr)

// let arr=[10,20,30,40]
// a=arr.join(" - ")
// a=arr.join("")
// console.log(a)

// let a1=[1,2]
// let a2=[3,4]
// let a3=[5,6]
// a=a2.concat(a1,a3)
// console.log(a)

// let movies=["movie1","movie2","movie3","movie4"]
// a=movies.toString()
// console.log(a)

// let arr=[2,3,4,5,6,7]
// let slicArr=arr.slice(3,8)
// console.log(slicArr)
// console.log(slicArr)

// let superhero=["spiderman","thor","superman","hulk"]
// superhero.splice(1,4)

// let arr=["html","css","js"]
// r=arr.join()
// console.log(r)

// const marks={
//     maths: 99,
//     science:76,
//     history:73
// }
// console.log(marks)

// const person={
//     name:"arpit",
//     age:17,
//     address:{
//         city:"ahmedabad",
//         pin:41
//     },
//     greet: function(){
//         return "hello everone"
//     }
// }
// console.log(person)

// const car={
//     brand:"bmw",
//     model:"m4",
//     year:2024
// }
// console.log(car)

// const employee={
//     name:"aazz",
//     id:14,
    
// }
// const students={
//     name:"aaz",
//     age:18,
//     marks:14
// }
// let profile=new Object();
// profile.name="aryan"
// profile.age=21
// console.log(profile)


// const students ={
//     name:"z",
//     age:17,
//     "last name ":"s",
//     email:"@gmail.com"
// }
// console.log(students["last name "])

// function car(brand,model){
//     this.brand=brand
//     this.model=model
// }
// const car1=new car("suzuki","maruti")

// const car2=new car("suzuki","swift")

// const students={
//     name:"ananya",
//     age:"22"
// }
// students.college="su"
// students["email"]="ananya@gmail.com"
// let keyname="good"
// students[keyname]="gooood"


// console.log(students)

// const person={}
// person.name="z"
// person.city="kalol"
// person["full name "]="zs"
// person["full name"]="za"
// console.log(person)

// const student={
//     name:"d",
//     age:"18",
//     cource:"cse"
// }
// student.name="d"
// console.log(student)

// student.cource
// const employee={
//     isGraduated:true
// }
// const person={
//     firstName:"shivam",
//     lastName:"kumar",
//     age:25,
//     fullName:function(){
//         return "full name of person is "+this.firstName+" "+this.lastName
//     },
//     isAdult:function(){
//      if (this.age>=18){
//        return true
//      }else{
//         return false
//      }
   
//     }
// }
// console.log(person.fullName())
// console.log(person.isAdult())

// const s={
//     name:"vishwas",
//     age:1,
//     course:"CSE"
// }
// for(const key in s){
//     console.log(key,s[key])
// }

// const students={
//     name:"s",
//     surname:"s",
//     age:"17"
// }
// cout=0
// for(const key in students){
//     console.log(key,students[key])
//     cout=cout+1
// }console.log(cout)

// const product={
//     name:"",
//     colour:[
//         "black",
//         "blue"
//     ]
// }
// console.log(product.colour[1])
// console.logO(product.man.con)


// const profile={
//     name:"albert",
//     address:{
//         city:"paris",
//         country:"france"
//     }
// }
// for(const key in profile.address){
//     console.log(key,profile.address[key])
// }

// const company={
//     name:"aaple",
//     addres:{
//         city:"california",
//         pin:"14"
//     },
//     emp:["steve","",""]
// }
// console.log(company.addres.city)
// for(const key in company.addres){
//     console.log()
// }

//  const cart=[
//      {name:"samsung",price:36000},
//     {name:"redmi smartphone",price:39000}
//     {name:"lg fridge",price:40000}
// ]
// for(let i=0;i<=cart.length-1;i++){
//     let product=cart[i]
//     console.log(product.name,product.price)
// }
// const students=[
//     {name:"dhyey",marks:75},
//     {name:"a",marks:85},
//     {name:"z",marks:78}
// ]
// let heigth=0
// for(let i=0;i<students.length;i++){
//     let studentData=students[i]
//     if(studentData.marks>heigth){
//         heigth=studentData.marks
//     }
// }console.log(heigth)
// const profile={
//     username:"gurav",
//     password:"1",
//     age:3   
// }
// console.log("address" in profile)
// console.log("age" in profile)

// console.log(profile.hasOwnProperty("password"))
// let keys=Object.keys(profile)
// console.log(keys)
// let valu=Object.values(profile)
// console.log(valu)
// let x=Object.entries(profile)
// console.log(x)

// const product={
//     name:"iphone 18 pro",
//     price:4700000,
//     di:10,
//     final: function(){
//         let final=this.price-(this.price*this.di/100)
//         return final
//     }
// }
// console.log(product.name,product.final())

// const data={
//     name:"adarsh",
//     last:"sharma"
// }

// const menu={
//     10:"pizza",
//     9:"dosa",
//     name:"madras cafe"
// }
// console.log(Object.keys(menu))

// const a={
//     name:"rajesh",
// }
// let z=a
// z.name="rakesh"
// console.log(a)

// const  arr1=["ahish","akash","anand"]
// let arr2=arr1
// console.log(arr1)
// arr2.reverse()
// arr1.sort().reverse()
// console.log(arr1)

// let a=1
// let z=4
// z=14
// console.log(a)

// function greet(name){
//     name="sham"
// }
// const user="ram"
// greet(user)

// function test(b){
//     b=20
// }
// function greet(){
//     students.name="sham"
// }

// const user={
//     name ="ram"
// }
// greet(user)
// console.log(user)

// const user={
//     name:"ram"
// }
// greet(user)

// const test=function(arr){
//     arr[1]=99
//     arr.push(100)
// }
// let nums=[10,20,30,40]



// let greetmsg="Hell"
// greetmsg[0]="h"
// console.log(greetmsg)
// let pet="cat"
// let lound=pet.toUpperCase()
// console.log(pet,lound)


// let arr=[1,2]
// arr[1]=4
// console.log(arr)

let arr=[1,4]
Object.freeze(arr)
console.log(arr)
         
