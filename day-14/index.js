//프로토타입의 역할
//정의 프로토타입은 객체가 다른 객체의 기능(속성과 메서드)를 물려받는 상속 메커니즘의 핵심입니다.
//작동 방식: 모든 객체는 자신을 만들어낸 프로토타입 객체를 참조하며, 자신이 가지고 있지 않은 속성이나
//메서드를 요청받으면 이 프로토타입은 객체를 따라 올라가며(이를 프로토타입 체인이라고합니다) 해당
//기능을 찾습니다. 핵심 : 클래스 본질은 결국 같은 프로토타입을 공유하고 상속받는 객체들의 집합니다.

let obj = { x: 1 };
let objC = Object.create(obj);

console.log(objC);

//클래스의의미
//자바스크립트 클래스는 비슷한 성질을 가진 객체들을 만들기 위한 틀입니다.
//class 키워드는 프로토타입 기반상속을 더 쉽고 익숙한 문법으로 사용할수 있게해줍니다.
//과거에는 주로 생성자함수와 프로토타입 속성을 직접 조작하여 클래스처럼 동작하는 ㅐ객체를 만들엇스빈다.
//Object.create(프로토타입객체) 함수는 지정된 프로토타입 객체를 상속하는 새로운 객체를 생성하여,
//클래스를 정의하는 기본 원리를 보여주는 중요한 방법입니다.
//현재는 class키워드를 사용하여 클래스를 정의하며 이방식이 내부적으로는 여전히 프로토타입상속을 이용합니다.

//프로토타입 객체 만들기
const animalPrototy = {
    //전통적 키밸류
    eat: function () {
        console.log("냠냠,밥을먹어요!");
    },
    sleep: function () {
        console.log("쿨쿨,잠을자요!");
    },
    //간결하고 현대적인방식
    eat_re() {
        console.log("냠냠밥!");
    },
    sleep_re() {
        console.log("쿨쿨잠");
    },
};

//animalPrototype을 상속하는 객체 만들기
const dog = Object.create(animalPrototy);
dog.bark = function () {
    console.log("멍멍");
};

console.log(dog);

//프로토타입 객체만들기
const carPrototype = {
    start() {
        console.log("엔진온");
    },
    stop() {
        console.log("엔진꺼짐");
    },
};

//carPrototype을 상속받는 객체만들기
const myCar = Object.create(carPrototype);
myCar.brand = "TESLA";
myCar.drive = function () {
    console.log(`${myCar.brand}이 자율주행으로달리는중`);
};

myCar.start();
myCar.drive();

console.log(myCar);

let user = {
    firstName: "gggg",
    lastName: "park",
    age: 33,
    getFullName: function () {
        return `${user.firstName} | ${user.lastName}`;
    },
};

console.log(user.getFullName());

//getFullName에서 어떻게 user내부의 프로퍼티에 접근할수 있었을까요?
//이유는 자바스크립트의 스코프 체인 덕분입니다.
//자바스크립트에서 변수나 식별자를 찾을때, 현재 스코프->바깥스코프->그바깥->전역스코프 순서대로 찾아나갑니다.
//이 연결구조가 마치 체인처럼 연결되어 있어서 스코프 체인이라 부릅니다.

//user객체는 함수 바깥에선언되어 있어서 함수안에서도 접근가능
//즉 전역혹은 바깥블록에 선언된 이름을 함수 내부에서 참조하는것은 문제없이 됩니다.

//그러나 이렇게 작성하는건 위험할수있습니다.
// getFullName: function () {
//         return `${user.firstName} | ${user.lastName}`;
//     },

//user 변수가 다른 객체로 바뀌거나 아예없어지면 코드가 깨질수가 있기때문입니다.

let user2 = user;
user2 = null;
// console.log(user2.getFullName()); //Uncaught TypeError: Cannot read properties of null (reading 'getFullName')
//그래서 더 안전하고 일반적인 방식은?
// this키워드를 사용하여 getFullName을 호출한 객체, 즉 user를 가리킵니다.
//따라서 객체의 자기 자신의 프로퍼티를 참조하는 가장 안전하고 유연한 방법입니다.

let user3 = {
    firstName: "gggg",
    lastName: "park",
    age: 33,
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

// let user4 = user3;
// user3 = null;
// console.log(user3.getFullName());
function user4(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = "길동";
    this.age = 33;
    this.getFullName = function () {
        return `${this.firstName} | ${this.lastName}`;
    };
    return;
}

const userPark = new user4("park");
const userKim = new user4("kim");
const userLee = new user4("lee");

console.log(userPark.getFullName());
console.log(userKim.getFullName());
console.log(userLee.getFullName());

console.log(userPark);
