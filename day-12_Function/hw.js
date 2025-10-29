const square = function (x) {
    console.log("first");
    return x * x;
};

// 문제 1: forEach()와 map()의 차이 이해
// 다음 두 코드 블록 A와 코드 블록 B 를 실행했을 때 콘솔에 출력되는 결과가 다른 이유를 호이스팅 개념을 사용하여 설명하세요.
// 코드 블록 A
console.log(addA(10, 5)); // (1) 15

function addA(x, y) {
    return x + y;
}

// 코드 블록 B
//console.log(addB(10, 5));
// (2) 일반적인 함수선언을 하지않아 호이스팅안됨.
// const addB 변수에 할당했으므로 할당이후 아래줄에 실행코드작성시 함수실행가능.

const addB = function (x, y) {
    console.log("aaa");
    return x + y;
};

// 문제 2: 화살표 함수(Arrow Function)의 간결 문법 적용
// 다음 sum 함수를 화살표 함수로 변환할 때, 가장 간결한 형태로 작성하고 그 이유를 설명하세요.
// 원본 함수 (함수 표현식)
const sumOriginal = function (a, b) {
    return a + b;
};

// 1) 화살표 함수로 변환하세요.
const sumArrow = (a, b) => a + b;

console.log(sumArrow(3, 7)); // 10

// 문제 3: 화살표 함수의 객체 리터럴 반환 (Return Object Literal)
// 다음 getTest 함수가 undefined를 반환하는 이유를 설명하고, 원하는 객체 { value: "객체 데이터" }를 반환하도록 코드를 수정하세요.

const getTest = () => {
    value: "객체 데이터";
};

console.log("1) getTest()의 현재 출력:", getTest());

// 2) getTest()가 undefined를 반환하는 이유를 설명하세요.
// 답변: () => 다음의 {}를 함수로직으로 이해하며 return값이 정의되지않아서. 의도대로 하려면 ()사용하여 객체{}를 묶어줌.

// 3) 객체를 올바르게 반환하도록 getTest 함수를 수정하세요.
const getObjFixed = () => ({ value: "객체 데이터" });

console.log("4) getObjFixed()의 올바른 출력:", getObjFixed());
