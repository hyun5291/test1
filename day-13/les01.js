//1.호이스팅
//함수가 선언되기전에 호출해도 에러발생x
//단 함수 호이스팅 현상은 함수 선언문에서만 발생하고 함수 표현식에서는 발생하지 않습니다.
// - 함수 선언문 (function hello(){})으로 작성된 함수는 실제코드에서 선언된 위치보다 앞서 호출해도 정산적으로 동작한다
// 자바스크립트 엔진이 함수를 코드 최상단으로 미리 옮겨 놓은 것처럼 동작하기 때문입니다.
// -반면, 변수에 함수를 할당하는 함수 표현식 (const arrow = function(){})의 경우에는
// 함수 자체가 호이스팅되지 않으므로 반드시 선언된 이후에만 호출해야합니다.
// 선언이전에 호출하려 하면 오류(에러)가 발생하게 됩니다.

hello(); // 함수선언보다 먼저 호출했는데도 작동
//  결과 : 테스트 : 함수선언문으로 작성된합수입니다.
function hello() {
    console.log("테스트 : 함수선언문으로 작성된합수입니다.");
}

// arrow(); // 에러발생(호이스팅안되서)

const arrow = function () {
    console.log("테스트 : 함수선언문으로 작성된합수입니다.");
};

//2. 함수의 반환과 종료(return)
//return 키워드는 함수 실행의 결과값을 호출한 곳으로 돌려주며, 동시에 함수의 실행을 즉시 종료시킵니다.
//return 문 이후에 작성된 코드는 실행되지 않습니다.

function pluseOne(num) {
    //방어코드: 전달된 값이 숫자가 아니라면 즉시 0을 반환하고 함수종료
    if (typeof num !== "number") {
        console.log("경고:숫자가 아닌값이 전달되엇습니다.");
        return 0;
    }
    return num + 1; //num이 숫자일때만실행
}

console.log(pluseOne("점심진짜뭐먹지"));

//3. 매겨변수 패턴(parameter patter)
//함수의 인자를 받는 매개변수 자리에도 다양한 문법을 사용할수있습니다.
//3.1기본값(default Value)
//인자가 전달되지 않아 undefined가 될 경우, 미리 설정해둔 기본값을 사용하도록 지정하는 문법입니다.
// y에 값이 전달되지 않으면 자동으로 0이 할당됩니다.라는 로직

function total(x, y = 0) {
    return x + y;
}
console.log(total(10, 20));
console.log(total(10));

//3.2구조분해할당(Destructuring Assignment)
//객체나 배열을 인자로 받을때, 함수 내부에서 코드를 작성할 필요 없이 매개변수 자리에서 바로 필요한 값만 추출하여 사용할수있습니다.

const user = {
    name: "psh",
    born: 1900,
};

//user.name 을 바로 "name"이라는 변수로 사용 가능
function getName({ name, born }) {
    console.log(born);
    return name;
}
console.log(getName(user));

const fruits = ["apple", "banana", "cherry"];

function getSecondItem([a, b]) {
    console.log(b);
    return a;
}
console.log(getSecondItem(fruits));

//3.3나머지 매개변수
// ...기호는 함수 매개변수에서 사용될때 나머지 매개변수 (Rest Parameter)라고 불리며,
//함수에 전달된 모든 추가 인자들을 자동으로 모아서 하나의 배열로 만들어 줍니다.
//...는 전달된 인자들을 '포장하는' 역할을 합니다. (분해 연산자 ...와 반대 역할)

function add(firstNum, ...rest) {
    console.log(rest); //전달된 나머지 인자들이 "배열"로 묶여서 나옴.
    //배열이 되엇기 대문에 .reduce()같은 배열 메서드를 사용할수 있습니다.
    return rest.reduce((acc, cur) => acc + cur, firstNum); //축약형
}

//1은 firstNum에 할당. 2,3,4는 ...rest에 배열로 할당
console.log(add(1, 2, 3, 4));
