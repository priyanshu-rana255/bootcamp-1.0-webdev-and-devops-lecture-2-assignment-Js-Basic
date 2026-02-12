console.log("array");
let evennumber = [];
let arr = [1, 2, 3, 45, 6, 6, 7, 8, 9, 998];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
        evennumber.push(arr[i])
    }
}
console.log(evennumber);
console.log(arr);


function greet1(fname, age, gender) {
    if (age < 18) {
        return false;
    }
    else {
        if (gender == "male") {
            console.log("Mr " + fname + " your age is " + age + " and your gender is " + gender + " you are eligible for vote");
        }
    }
}

let user1 = [{
    name: "Alice",
    age: 23,
    gender: "female"
}, {
    name: "Hari",
    age: 23,
    gender: "male"
}, {
    name: "Kirat",
    age: 5,
    gender: "female"
},]

for (let i = 0; i < user1.length; i++) {
    greet1(user1[i].name, user1[i].age, user1[i].gender)
}