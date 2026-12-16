console.log("Hello, world!");

let name = "John Doe";
let age = 30;
let surname = "Jane Smith";
const PI = 3.14;

console.log("Name:", name);
console.log("Age:", age);
console.log("Surname:", surname);
console.log("PI:", PI);

/*
+ บวก
- ลบ
* คูณ
/ หาร
% หารเอาเศษ
*/

let a = 5
let b = 10
let c = a + b
console.log("name + surname:", name + " " + surname);
console.log(c)

/**
 == เท่ากับ
 != ไม่เท่ากับ
 > มากกว่า
 < น้อยกว่า
 >= มากกว่าหรือเท่ากับ
 <= น้อยกว่าหรือเท่ากับ
 */

    let num1 = 10
    let num2 = 20
    let total = num1 + num2
    console.log(total)

// if condition
if (num1 < num2){
    console.log("num1 is less than num2")
}

//if else condition
if(num1 < num2){
    console.log("num1 is less than num2")
} else{
    console.log("num1 is greater than num2")
}

//if else if condition
if (num1 < num2){
    console.log("num1 is less than num2")
} else if (num1 > num2){
    console.log("num1 is greater than num2")
} else{
    console.log("num1 is equal to num2")
}

let score = 85
if (score >= 90){
    console.log("Grade A")
}else if (score >= 80){
    console.log("Grade B")
}else if (score >= 70){
    console.log("Grade C")
}else if (score >= 60){
    console.log("Grade D")
}else {
    console.log("Grade F")
}
