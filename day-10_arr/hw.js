// 문제 1: 배열 생성 및 길이 확인 (성긴 배열)
// 다음 코드를 실행했을 때, 각 배열의 길이와 배열의 세 번째 요소([2])의 값을 예측하고 이유를 설명하세요.
let sparse1 = [1, , , 4];
let sparse2 = [, ,];

console.log("===== 문제 1 결과 예측 =====");

// 1. sparse1
console.log("1) sparse1의 길이:" /* 예측 */); //4
console.log("2) sparse1[2]의 값:" /* 예측 */); //undefined(empty)
// 이유: 1,empty,empty,4 총4개로 보여짐.
//      방은 있으나, 비어져있으므로 undefined

// 2. sparse2
console.log("3) sparse2의 길이:" /* 예측 */); //2
console.log("4) sparse2[2]의 값:" /* 예측 */); //undefined
// 이유: 마지막도 empty면 방곤간자체를 없애기로 룰을 정함.
//      방자체가없으니 값지정도 못함.

console.log(sparse2.length);
console.log(sparse2[2]);

let result1 = new Array(3); // Array()에 숫자 인자 하나만 전달
let result2 = Array.of(3); // Array.of()에 숫자 인자 하나만 전달
let result3 = new Array("3"); // Array()에 문자열 인자 하나만 전달

console.log("===== 문제 2 결과 예측 =====");

console.log("1) result1:" /* 예측 */); //[ , , ]
// 이유: 방3개있는 배열 생성

console.log("2) result2:" /* 예측 */); //[3]
// 이유: 괄호안에 있는 그대로 배열을 만드는 메서드

console.log("3) result3:" /* 예측 */); // [ "3" ]
// 이유: 숫자가아니면 그대로 배열 생성

let str = "Array";

// Array.from()을 사용하여 요구사항에 맞는 배열 arrResult를 생성하세요.
let arrResult = Array.from(str, (a, b) => a + "_" + b);

console.log("arrResult:", arrResult);
// 예측: [ 'A_0', 'r_1', 'r_2', 'a_3', 'y_4' ]
