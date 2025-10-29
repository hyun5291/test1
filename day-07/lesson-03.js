//for of

let arr = [1, 2, 3, 4, 5, 6];
let sum = 0;
for (let a of arr) {
    console.log("a:", a);
    sum = sum + a;
}
console.log("sum:", sum);

let str = "testabC";

for (let a of str) {
    console.log("a:", a);
}

let a = 2;
console.log("a:", a);

// 객체for of
let obj = { x: 4, y: 5, z: 6 };
console.log(obj);
console.log(Object.keys(obj)); //(3) ['x', 'y', 'z']
// for (let a of obj) {
//     console.log("a: ", a); //lesson-03.js:28 Uncaught TypeError: obj is not iterable
// }
for (let a of Object.keys(obj)) {
    console.log("a:", a);
    console.log("obj[a]:", obj[a]);
    console.log("obj.a:", obj.a); //undefined
}
console.log(obj.x);

console.log("Object.values(obj):", Object.values(obj));
for (let b of Object.values(obj)) {
    console.log("b:", b);
}
console.log("=================================================");
console.log("Object.entries(obj):", Object.entries(obj));
for (let a of Object.entries(obj)) {
    console.log("a:", a);
    console.log("Object.entries(a):", Object.entries(a));
}

const arr2 = [1, 2, 3];
arr2.name = "numbers";
console.log(arr2.name); // "numbers"
console.log(arr2); //[1, 2, 3, name: 'numbers'];
console.log("=================================================");
let test_arr = { a: "X", b: "Y" };
console.log(test_arr);
console.log("=================================================");

//for-in
//of랑 거의비슷한데,
//of는 if다음에 이터러블 객체가와야하지만
//in은 in다음에 어떤객체도가능.

let users = {
    u1: "김씨",
    u2: "박씨",
    u3: "이씨",
};

for (let p in users) {
    console.log(p);
    console.log(users.p); //undefined;
    console.log(users[p]);
}

// for (let p of users) {
//     console.log(p); //lesson-03.js:69 Uncaught TypeError: users is not iterable
// }

console.log("=================================================");
const arr3 = [10, 20, 30];
arr3.custom = "test"; // 배열에 커스텀 속성 추가

console.log("=== for...in ===");
for (let index in arr3) {
    console.log(index, arr3[index]);
    // 0 10
    // 1 20
    // 2 30
    // "custom" "test" -> 배열의 커스텀 속성까지 포함됨
}

console.log("=== for...of ===");
for (let value of arr3) {
    console.log(value);
    // 10
    // 20
    // 30
    // 커스텀 속성 "test"는 무시됨
}
