console.log("Hello")
const first = 1;
const second = 2;
console.log(first);
const str = "Ranjani";
console.log(str);
const fruits = ["Mango", "Grapes" , "banana"]
console.log(fruits[0]);
fruits[2] = "Orange";
console.log(fruits[2]);
const arr = [1, "Riya",false,2.4]
console.log(arr);
for(let i=0; i<arr.length;i++){
    console.log(arr[i]);
}
//const a = document.getElementById("ptag")a.innerHTML= "This is my Fourth class "
function newfunction(){
    console.log("This is a new function")
}
//newfunction();

const input = document.getElementById("eventListener")
const output = document.getElementById("Ptag")
input.addEventListener("input", ()=>{
    output.textContent = input.value;
});
const newvar = document.createElement("p");
newvar.textContent = "New paragraph";
document.body.appendChild(newvar);