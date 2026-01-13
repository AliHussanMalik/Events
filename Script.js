let a = 25;
let btn =document.querySelector("#btn1");

btn.onclick =()=>{
console.log("button is clicked");
a+=1;
console.log(a);
}
let Div01 = document.querySelector("#Div01");

Div01.onmouseover =()=>{
    console.log("Your are inside the First Div");
    a+=1;
console.log(a);
}
let btn02 = document.querySelector(".btn02");

btn02.onclick =()=>{
    console.log("button is clicked");
    a+=1;
console.log(a);
}
let Div02 = document.querySelector("#Div02");

Div02.onmouseover = () => {
    console.log("Your are inside the second Div");
a+=1;
console.log(a);
};