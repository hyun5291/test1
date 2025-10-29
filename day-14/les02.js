//this
//일반함수는 호출위치에따라 this를정의
//화살표함수는 자신이 선언된 함수범위에서 this를정의

//일반함수-호출할때 결정 누가불렀는가?
//화살표함수- 선언될때 결정 어디서 만들어졌는가

//일반함수 - 호출할때 this 결정
//화살표함수 - 만들때 this 고정

// let gg = "ddf";

// var gg = 234234;
// const gg = "HH";
const user = {
    name: "park234",
    gg: "aa123",
    normal: function () {
        console.log(this.gg);
    },
    arrow: () => {
        console.log(this.gg);
    },
};
// var gg = "asdf";

user.normal();
//화살요팜수의 this는 자신을 선언한 시점의 상위 스코프에서 가져옴.
//화살표함수는 자체적인 this를 가지지 않습니다.
//여기서 arrow는 user객체안에서 선언되어있지만 그 정의 위치(상위스코프)는 user객체가 아니라
//전역(global)입니다.
//즉 화살표함수는 user안에서 만들어졌지만 this는 user가아님
//->전역 컨텍스트의 this를 물려받음
user.arrow();

const newUser = {
    name: "Kim",
    normal: user.normal,
    arrow: user.arrow,
};

console.log(newUser.normal());

//1새객체생성
//2user.prototype
//ㅎ함수내부this가그새객체
//this.name=;oar사ㅣㄹ행
//this가변환

function User(name) {
    this.sdf = name;
}
User.prototype.normal = function () {
    console.log(this.sdf);
};
User.prototype.arrow = () => {
    console.log(this.sdf);
};

const park = new User("park");
park.normal();
park.arrow();
console.log(park);
//여기서 User.

//자바스크립트 this의 스코프이해
//1.일반함수안의 this와 콜백의 문제
//자바스크립트에서 this는 어디서 선언되엇는가 가 아니라 어떻게 호출되었는가에 따라 결정
//특히 일반 함수는 호출될 때마다 this가 달라진다

const timer = {
    name: "park",
    timeout: function () {
        setTimeout(function () {
            console.log(this.name);
        }, 1000);
    },
};

timer.timeout();

// timer > timeout > setTimeout > 화살표함수 callback

//timer.timeout()이 호출될때 timeout메서드안에 this는 timer객체를 가리킨다.
//timeout()메서드는 timer 객체의 메서드로 호출되었기때문에 이시점에서의 this 는 timer 객체를 가리킵니다.

//하지만 문제는 그 안의 settimeout()에전달한 콜백함수입니다.
//setTimeout()안의 콜백함수는 일반함수(funtion (){})로 정의 되어있습니다.

//setTimeout()은 우리가 넘겨준 콜백함수를 부라우저가 나중에 실행시킵니다.
//이떄,브라우저는 "timer 객체의 메서드처럼"호출하지 않스빈다.
//그냥 일반함수처럼 단독으로실행

//일반함수가 단독으로 호출되면 그안의 this는 전역객체를 가리키게 됩니다.ㅏ
//전역객체에는 name속성이없기때문에 this.name은 언디파인드
//즉 콜백 함수가 실행될때 timer와의 연결이 끊어버린것이죠.

//일반 함수는 호출될때의 문맥에 따라 this가결정되는데
//setTimerout은 콜백을 특정 객체의 메서드로호출하지 않습니다.

//ㄸ라서 이 콜백의 this는 기본적으로 전역객체를가리키며
//thios.name은언디파인드가됨

const timer2 = {
    name: "park",
    timeout: function () {
        setTimeout(() => {
            console.log(this.name);
        }, 1000);
    },
};

const timer3 = {
    name: "park",
    timeout: function () {
        console.log(this.name);
    },
};

timer2.timeout();

//화살표함수는 자신만의 this를 가지지않는다
//대신 자신이 만들어질때의 상위스코프의 this를 그대로사용한다.
//위코드에서 settimeout()의 콜백은 화살표 함수이므로
//그 안의 this는 timeout메서드의 this, 즉 timer2 객체를 그대로 물려 받습니다.

//setTimeout이 상위 스코프가 될수 없는 이유
//setTimeout은 함수를 호출하는 주체이지,스코프를 만드는 함수가아니다.
//즉,setTimeout은 단지 우리가 준 콜백함수를 나중에 실행해주는 역할만합니다.
//그 콜백이 어디에서 선언됬는지를 전혀 신경쓰지 않습니다.

//setTimeout은 자바스크립트읳 마수는 맞습니다.
//단,일반벅인함수와는달리 비동기적으로 콜백을 예약하는 역할을ㅇ합니다.

//프로토타입문법
function User12() {
    this.firstName = "";
    this.lastName = "";
}
User12.prototype.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
};

//클래스문법
class User13 {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}

console.log("first");
const user122 = new User12();
console.log(user122);
