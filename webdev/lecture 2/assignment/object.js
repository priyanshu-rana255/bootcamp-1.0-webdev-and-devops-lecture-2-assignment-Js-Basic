console.log("object");
function greet(name, age) {
    console.log("hello " + name + " you are " + age + " year old");
    console.log(age);
}

let user = {
    name: "alice",
    age: 23
}
greet(user.name, user.age);

function greet1(fname, age, gender) {
    if (gender == "female") {
        if (age < 18) {
            console.log("Ms " + fname + " your age is " + age + " you are not eligible for vote");
        }
        else {
            console.log("Ms " + fname + " your age is " + age + " you are eligible for vote");
        }
    }
    else {
        if (age < 18) {
            console.log("Mr " + fname + " your age is " + age + " you are not eligible for vote");
        }
        else {
            console.log("Mr " + fname + " your age is " + age + " you are eligible for vote");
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


