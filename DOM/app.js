
//  let heading = document.getElementById('special');

//   console.log(document);
//  console.log(heading);

// heading.style.color="red";

// // class selector

// let sameClass = document.getElementsByClassName("same");

// console.log(sameClass);

// sameClass[0].style.fontsize = "50px";
// sameClass[1].style.backgroundColor="blue"


// let section = document.getElementsByTagName("section");

// console.log("section")
// section[0].style.color="pink";


// queryselector

// let heading =  document.querySelector("#special");
// heading.style.fontsize = "60px";

// let sameClass = document.querySelector(".same");
// sameClass.style.backgroundColor="blue"

// let sameClass = document.querySelectorAll(".same");
// console.log(sameClass);

// sameClass.forEach((item)=>{
//     item.style.color = "pink"
// })

// innerHTML
let heading =  document.querySelector("#special");

heading.innerHTML = " hii i am learining DOM"


let unOrder = document.querySelector("#list");

// create element
let li = document.createElement("li");
// adding content in element
li.innerHTML = "item list 1";
// adding  this element in parent
unOrder.appendChild(li);