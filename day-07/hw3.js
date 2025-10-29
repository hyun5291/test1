for (let a = 0; a < 10; a++) {
    console.log(a);
}

let foods = ["떡볶이", "김밥", "치킨"];
for (const a of foods) {
    console.log(a);
}

let user = {
    name: "홍길동",
    age: 28,
    job: "개발자",
};

for (const k in user) {
    console.log(k, ":", user[k]);
}
