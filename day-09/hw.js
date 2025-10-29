// ## 🎯 **학습 목표**

// - 객체를 다양한 방식으로 **생성**할 수 있다. (`리터럴`, `new`, `Object.create`)
// - 점(`.`)과 대괄호(`[]`)를 활용해 **프로퍼티를 접근 및 수정**할 수 있다.
// - `for-in`과 `Object.keys()` + `for-of`를 사용하여 객체의 **속성을 탐색**할 수 있다.
// - `Object.assign()`과 스프레드 연산자를 통해 **객체 복사를 실습**할 수 있다.
// - `JSON.stringify()`와 `JSON.parse()`를 사용해 **객체 직렬화와 복원**을 구현할 수 있다.
// - `Object.create()`로 프로토타입을 지정해 객체 간 **상속 관계를 구성**할 수 있다.

// ## 📌 **과제 내용**

// ### 🌱 문제 1: 객체 생성 (`리터럴`)

// 아래 조건에 맞는 사용자 정보를 담은 객체 `user`를 **객체 리터럴**을 사용하여 만들어보세요.
// ****

// ### 요구사항:

// - 이름: `"Alice"`
// - 나이: `25`
// - 이메일: `"alice@example.com"`
// - 주소: 객체 형태로 포함
//     - 도시: `"Seoul"`
//     - 우편번호: `"12345"`

// ```jsx
// // 여기에 작성
// let user = {

// };
// ```

// ### 🌱 문제 2: 객체 복사

// `user` 객체를 복사한 새 객체 `userCopy`를 만들어보세요. 단, 다음을 지켜야 합니다.

// - `user`의 모든 프로퍼티를 복사
// - 복사 후 `userCopy.name`을 `"Bob"`으로 바꿔도 `user.name`에는 영향이 없어야 함

// ```jsx
// // Object.assign() 또는 스프레드 연산자를 사용해 보세요.
// ```

// ### 🌱 문제 3: 객체 직렬화 & 역직렬화

// 1. `userCopy` 객체를 `JSON.stringify()`로 직렬화하여 문자열로 저장
// 2. 다시 그 문자열을 `JSON.parse()`로 파싱하여 새 객체로 되돌리세요
// 3. 원래 객체와 새로 파싱된 객체의 내용을 비교해보세요

let user = {
    name: "Alice",
    age: 25,
    "e-mail": "alice@example.com",
    address: {
        city: "Seoul",
        post: "12345",
    },
};
console.log("=========Object user=========");
console.log(user);

let userCopy = Object.assign({}, user); //let userCopy = { ...user };
console.log("=========Object userCopy=========");
console.log(userCopy);

userCopy.name = "Bob";
console.log("user.name>", user.name);

let sf = JSON.stringify(userCopy);
console.log("=========stringify sf=========");
console.log(sf);

let pp = JSON.parse(sf);
console.log("=========parse pp=========");
console.log(pp);
