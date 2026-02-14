console.log("i am goin to win");
// funtion, loop , ifelse
function sum(a, b) {
    return a + b;
}
function canvote(age) {
    if (age < 18) {
        return true;
    }
    else {
        return false;
    }
}
function check_num(num) {
    if (num % 2 == 0) {
        return "even";
    }
    else {
        return "odd";
    }
}
function sum1_to_n(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }
    return sum;
}

let a = sum(2, 3)
console.log(a);
let b = canvote(23);
console.log(b);
let c = check_num(23);
console.log(c);
let d = sum1_to_n(1000);
console.log(d);

//complex type - object,array
let user = [{
    name: "harki",
    age: 14,
    address: "jumli taliya",
    gender: "male"
}, {
    name: "joni",
    age: 44,
    address: "jumli taliya",
    gender: "female"
}, {
    name: "vohi",
    age: 67,
    address: "jumli taliya",
    gender: "female"
}
]

for (let i = 0; i < user.length; i++) {
    if (user[i].gender == "male") {
        console.log("Mr " + user[i].name, user[i].age, user[i].address);
    }
    else {
        console.log("Mrs " + user[i].name, user[i].age, user[i].address);
    }
}

function check() {
    let arr1=[];
    let arr = [2, 3, 454, 65, 4, 3, 125, 46, 342, 2]
    for (let i = 0; i < arr.length; i++) {
    if (arr[i]>= 18) {
        arr1.push(arr[i])
    }
}
return arr1;
}

let arr1=[];
arr1=check();
console.log(arr1);


