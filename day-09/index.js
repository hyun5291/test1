let point = {
    x: 0,
    y: 1,
};

let book = {
    "main dd": "자바",
    "se-gg": "스크립트",
};

//식별자에 공백넣거나 하이픈쓰려면 키값을 문자열로 감쌀수있음
console.log(book["main dd"]);
console.log(book["se-gg"]);
console.log(book);

let newObj = Object.create({ x: 1, y: 2 }); //빈객체고 상속
console.log(newObj);
console.log(newObj.x);
if (newObj == null) {
    console.log("널");
} else {
    console.log("널아님");
}

let newObj2 = Object.create({ x: 5, y: 6 }); //객체에 키밸루존재
newObj2.x = 2; //객체에 키밸루존재
console.log(newObj2);
console.log(newObj2.x);

let ob_1 = {};
let ob_2 = new Object();
let ob_3 = Object.create(Object.prototype);
let ob_4 = Object.create({});
let ob_5 = Object.create({ x: 1, y: 2 }, Object.prototype);

console.log(ob_1);
console.log(ob_2);
console.log(ob_3);
console.log(ob_4);
console.log(ob_5);

let ob_6 = Object.create(Object, Object.prototype);
console.log(ob_6);

let user = { n: "a" };
let info = { job: "pro", email: "asdf@dsf.dsf" };

console.log(Object.keys(info));
for (let key of Object.keys(info)) {
    //
    console.log(key);
    user[key] = info[key];
}
console.log(user);

let book1 = {
    "main title": "자바스크립트", // 프로퍼티 이름에 스페이스(공백)와 하이픈(-)이 들어 있으므로 문자열 리터럴을 썼습니다.
    "sub-title": "자바스크립트 완벽 가이드",
    author: {
        firstName: "David",
        lastName: "Flamenco",
    },
};

console.log(book1);

let c2 = { ...book, ...book1 };
console.log(c2);

let c3 = Object.assign({}, book, book1);
let c4 = Object.assign({}, book, book1);

let gg = c3 === c4;

console.log("gg:", gg);

let c6 = { a: 3 };
let c7 = { a: 3 };

let gg1 = c6 === c7;
console.log("gg1:", gg1);
