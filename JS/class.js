// 1. 프로토타입(prototype)의 역할
// 자바스크립트는 프로토타입 기반 언어입니다.

// 정의: 프로토타입(prototype)은 객체가 다른 객체의 기능(속성과 메서드)을 물려받는 상속 메커니즘의 핵심입니다.
// 작동 방식: 모든 객체는 자신을 만들어낸 프로토타입 객체를 참조하며, 자신이 가지고 있지 않은 속성이나 메서드를 요청받으면
// 이 프로토타입 객체를 따라 올라가며(이를 프로토타입 체인이라고 합니다.) 해당 기능을 찾습니다.
// 핵심: 클래스 본질은 결국 같은 프로토타입을 공유하고 상속받는 객체들의 집합입니다.

// 2. 클래스(class)의 의미
// 자바스크립트 클래스(class)는 비슷한 성질을 가진 객체들을 만들기 위한 틀(설계도) 입니다.
// class 키워드는 프로토타입 기반 상속을 더 쉽고 익숙한 문법으로 사용할 수 있게 해줍니다.

// 과거에는 주로 생성자 함수(Constructor Function)와 prototype 속성을 직접 조작하여 클래스처럼 동작하는 객체를 만들었습니다.
// Object.create(): Object.create(프로토타입 객체) 함수는 지정된 프로토타입 객체를 상속하는 새로운 객체를 생성하여,
// 클래스를 정의하는 기본 원리를 보여주는 중요한 방법입니다.
// 현재는 class 키워드를 사용하여 클래스를 정의하며, 이 방식이 내부적으로는 여전히 프로토타입 상속을 이용합니다.

// 프로토타입 객체 만들기
const animalPrototype = {
    // 전통적인 key-value 형태
    // eat: function () {
    //     console.log("냠냠, 밥을 먹어요!");
    // },
    // sleep: function () {
    //     console.log("쿨쿨, 잠을 자요!");
    // },

    // 간결하고 현대적인 방식
    eat() {
        console.log("냠냠, 밥을 먹어요!");
    },
    sleep() {
        console.log("쿨쿨, 잠을 자요!");
    },
};

// animalPrototype을 상속하는 객체 만들기
const dog = Object.create(animalPrototype);
dog.bark = function () {
    console.log("멍멍!");
};

dog.eat(); // 냠냠, 밥을 먹어요!
dog.sleep(); // 쿨쿨, 잠을 자요!
dog.bark(); // 멍멍!

console.log(dog);

// 프로토타입 객체 만들기
const carPrototype = {
    start() {
        console.log("엔진이 켜졌습니다.");
    },
    stop() {
        console.log("엔진이 꺼졌습니다.");
    },
};

// carPrototype을 상속받는 객체 만들기
const myCar = Object.create(carPrototype);

myCar.brand = "TESLA";
myCar.drive = function () {
    console.log(`${myCar.brand}이/가 자율주행모드로 달리고 있습니다.`);
};

myCar.start();
myCar.drive();
myCar.stop();

console.log(myCar);

let user = {
    firstName: "9Diin",
    lastName: "Park",
    age: 33,
    getFullName: function () {
        return `${user.firstName} | ${user.lastName}`;
    },
};

console.log(user.getFullName()); // 9Diin | Park

// getFullName에서 어떻게 user 내부의 프로퍼티에 접근할 수 있었을까요?
// 이유는 자바스크립트의 스코프 체인 덕분입니다.
// 자바스크립트에서 변수나 식별자를 찾을 때, 현재 스코프 -> 바깥 스코프 -> 그 바깥 ... -> 전역 스코프 순서대로 찾아 나갑니다.
// 이 연결 구조가 마치 체인처럼 연결되어 있어서 "스코프 체인"이라 부릅니다.

// user 객체는 함수 바깥에 선언되어 있어서 함수 안에서도 접근할 수 있는 겁니다.
// 즉, 전역 혹은 바깥 블록에 선언된 이름을 함수 내부에서 참조하는 것은 문제 없이 됩니다.

// 그러나 이렇게 작성하는 건 위험할 수 있습니다.
// getFullName: function () {
//     return `${user.firstName} | ${user.lastName}`;
// },

// user 변수가 다른 객체로 바뀌거나, 아예 없어지면 코드가 깨질 수가 있기 때문입니다.

let user2 = user;
user2 = null;

// console.log(user2.getFullName()); // Cannot read properties of null (reading 'getFullName')

// 그래서 더 안전하고 일반적인 방식은?
// this 키워드를 사용하여 getFullName을 호출한 객체, 즉 user를 가리킵니다.
// 따라서 객체의 자기 자신의 프로퍼티를 참조하는 가장 안전하고 유연한 방법입니다.

let user3 = {
    firstName: "9Diin",
    lastName: "Park",
    age: 33,
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

console.log(user3.getFullName()); // 9Diin | Park

function user4() {
    this.firstName = "홍";
    this.lastName = "길동";
    this.age = 33;

    this.getFullName = function () {
        return `${this.firstName} | ${this.lastName}`;
    };
}

const res = new user4();
console.log(res.getFullName());

const kim = {
    firstName: "아무개",
    lastName: "김",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

const lee = {
    firstName: "아무개",
    lastName: "이",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

const park = {
    firstName: "아무개",
    lastName: "박",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

console.log(kim.getFullName()); // 아무개 김
console.log(lee.getFullName()); // 아무개 이
console.log(park.getFullName()); // 아무개 박

function User(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;

    this.getFullName = function () {
        return `${this.firstName} | ${this.lastName}`;
    };
}

const userKim = new User("김", "아무개"); // 생성자 함수 - 하나의 객체 데이터
const userLee = new User("이", "아무개"); // 생성자 함수 - 하나의 객체 데이터
const userPark = new User("박", "아무개"); // 생성자 함수 - 하나의 객체 데이터

console.log(userKim);
console.log(userLee);
console.log(userPark);

console.log(userKim.getFullName());

// this
// 일반 함수는 호출 위치에 따라 this를 정의한다.
// 화살표 함수는 자신이 선언된 함수 범위에서 this를 정의한다.

// 일반 함수 -> 호출할 때 결정된다. ("누가 불렀는가?")
// 화살표 함수 -> 선언될 때 결정이된다. ("어디서 만들어졌는가?")

// 일반 함수 -> 호출할 때 this를 결정
// 화살표 함수 -> 만들 때 this 고정

const user = {
    name: "Park",
    normal: function () {
        console.log(this.name);
    },
    // ✅ 가장 마지막에 설명하세요.
    // 이 코드는 어디서 "만들어지고" 있나요?
    // - user 객체 리터럴 { ... } 안에 있지만
    //   실제로는 전역 코드에서 user 라는 객체를 만들고 있는 중이에요.
    // - 즉, 이 화살표 함수는 "전역 스코프 안에서 생성된 객체 리터럴의 한 속성"으로 만들어진 것입니다.
    // 그래서 화살표 함수는 이렇게 생각하면 됩니다.
    // “내가 만들어질 때의 상위 스코프(=전역)의 this를 그대로 쓰겠다.”
    arrow: () => {
        console.log(this.name);
    },
};

// normal 함수는 일반 함수입니다.
// 일반 함수에서의 this는 호출한 주체(= 점 앞의 객체)를 가리킵니다.
user.normal(); // Park

// 화살표 함수의 this는 자신을 선언한 시점의 상위 스코프에서 가져옵니다.
// 화살표 함수는 자체적인 this를 가지지 않습니다.
// 여기서 arrow는 user 객체 안에서 선언되어 있지만, 그 정의 위치(상위 스코프)는 user 객체가 아니라 전역(global)입니다.

// 즉, 화살표 함수는 "user 안에서 만들어졌지만, this는 user가 아님"
// -> 전역 컨텍스트의 this를 물려받음
user.arrow(); // ""

const newUser = {
    name: "Kim",
    normal: user.normal,
    arrow: user.arrow,
};

newUser.normal(); // Kim
newUser.arrow(); // ""

// 1. 새 객체 {} 생성
// 2. 그 객체의 프로토타입을 User.prototype으로 연결
// 3. 함수 내부의 this가 그 새 객체를 가리킴
// 4. this.name = "Park" 실행
// 5. this(즉, 새 객체)가 반환

function User(name) {
    this.name = name;
}

User.prototype.normal = function () {
    console.log(this.name);
};

User.prototype.arrow = () => {
    console.log(this.name);
};

const park = new User("Park"); // ➡️ park는 { name: "Park" }인 객체가 됩니다.
park.normal(); // Park => 호출한 주체(점 앞의 객체)가 this로 결정
park.arrow(); // "" => 화살표 함수는 자신만의 this를 갖지 않습니다. 대신 선언된 시점의 상위 스코프(this)를 그대로 물려받습니다.

// 여기서 User.prototype.arrow = () => { ... }
// 이 코드는 전역 스코프에서 실행되는 문장이에요.

// 즉, 이 화살표 함수가 만들어질 때의 상위 스코프는 전역 컨텍스트입니다.
// 따라서 화살표 함수 내부의 this는 전역 객체(window나 global)를 가리킵니다.

// let name = "바보";
// console.log(window.name); // 대부분의 경우 "" (빈 문자열)

// var name = "바보";
// window.name = "바보";
// console.log(window.name); // "바보"

// 전역 등록 (window)
// var: ✅ 전역 객체(window/global)에 등록
// let : ❌ 등록 안 됨
// const : ❌ 등록 안 됨

// 자바스크립트 this의 스코프 이해

// 1. 일반 함수 안의 this와 콜백의 문제
// 자바스크립트에서 this는 "어디서 선언됐는가"가 아니라 "어떻게 호출됐는가"에 따라 결정됩니다.
// 특히 일반 함수는 호출될 때마다 this가 달라집니다.

const timer = {
    name: "Park",
    timeout: function () {
        setTimeout(function () {
            console.log(this.name);
        }, 2000);
    },
};
timer.timeout(); // undefined

// timer.timeout()이 호출될 때, timeout 메서드 안의 this는 timer 객체를 가리킵니다.
// timeout() 메서드는 timer 객체의 메서드로 호출되었기 때문에, 이 시점에서의 this는 timer 객체를 가리킵니다.

// 하지만 문제는 그 안의 setTimeout()에 전달한 콜백 함수입니다.
// setTimeout() 안의 콜백 함수는 일반 함수(function () {})로 정의되어 있습니다.

// setTimeout()은 우리가 넘겨준 콜백 함수를 브라우저가 나중에 실행시킵니다.
// 이때 브라우저는 "timer 객체의 메서드처럼" 호출하지 않습니다.
// 그냥 일반 함수처럼 단독으로 실행합니다.

// 일반 함수가 단독으로 호출되면, 그 안의 this는 전역 객체(window나 global)를 가리키게 됩니다.
// 전역 객체에는 name 속성이 없기 때문에, this.name은 결국 undefined가 됩니다.
// 즉, 콜백 함수가 실행될 때 timer와의 연결이 끊겨버린 것이죠.

// 일반 함수는 호출될 때의 문맥(context)에 따라 this가 결정되는데,
// setTimeout은 콜백을 특정 객체의 메서드로 호출하지 않습니다.

// 따라서 이 콜백의 this는 기본적으로 전역 객체(window)를 가리키며,
// this.name은 undefined가 됩니다.

// 두 번째 예제
const timer2 = {
    name: "Park",
    timeout: function () {
        setTimeout(() => {
            console.log(this.name); // Park
        }, 2000);
    },
};
timer2.timeout();

// 화살표 함수는 자신만의 this를 가지지 않습니다.
// 대신 자신이 만들어질 때의 상위 스코프의 this를 그대로 사용합니다.

// 위 코드에서 setTimeout()의 콜백은 화살표 함수이므로,
// 그 안의 this는 timeout 메서드의 this, 즉 timer2 객체를 그대로 물려받습니다.

// setTimeout이 상위 스코프가 될 수 없는 이유
// setTimeout은 함수를 호출하는 주체이지, 스코프를 만드는 함수가 아닙니다.
// 즉, setTimeout은 단지 우리가 준 콜백 함수를 "나중에 실행해주는 역할"만 합니다.
// 그 콜백이 어디에서 선언됐는지를 전혀 신경쓰지 않습니다.

// setTimeout은 자바스크립트의 함수(Function) 맞습니다.
// 단, 일반적인 함수와는 달리 “비동기적으로 콜백을 예약하는 역할” 을 합니다.

// 클래스 문법
class User {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}

// 프로토타입 문법
function User(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
}
User.prototype.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
};
