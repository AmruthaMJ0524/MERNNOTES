

// //object


// let person={
//     name:"Ammu",
//     age:19,
//     favcolor:"pink",
//     isteacher:"true"
// }

// console.log(person)
// console.log(person.age);
// console.log(person["favcolor"]);


// // update in object
// person.name="Amrutha jaygondar";
// console.log(person);

// //add property

// person.address="Bydagi";
// console.log(person);


// // delete
// delete person.age;
// console.log(person);


// advance topic -> method
   

let marks={
    dbms:70,
    web:80,
    python:90,
    details:function (){
        let total=this.dbms + this.web + this.python
         return (`my total marks is ${total}`)
    }
}
console.log(marks.details())