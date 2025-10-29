// 과제 1: 호이스팅(Hoisting)과 함수 표현식의 이해
// 다음 코드가 실행될 때 발생하는 현상과 예측되는 결과를 설명하고, 실제로 코드를 수정하여 정상적으로 동작하도록 만드세요.
//console.log(getResult(5)); // Q. 예상되는 결과는? (호출 위치 확인)
//에러. 함수선언이 변수에 할당되어 호이스팅되지않음.

// const getResult = function (x) {
//     return x * 2;
// };
// console.log(getResult(5));

// 과제 2: 매개변수 패턴과 반환(Return) 활용
// 주어진 사용자 정보 객체를 처리하는 함수 formatUserInfo를 완성하세요.
// 요구 사항:
// 함수는 하나의 인자(객체)를 받으며, 이 객체에는 name과 age 속성이 포함되어 있습니다.
// *구조 분해 할당(Destructuring Assignment)을 사용하여 매개변수에서 바로 name과 age를 추출해야 합니다.
// age가 전달되지 않았을 경우 기본값(Default Value)으로 20을 사용해야 합니다.
// name이 없거나 빈 문자열일 경우, 방어 코드(if)를 사용하여 "이름을 알 수 없습니다."라는 문자열을 즉시 반환하며 함수를 종료해야 합니다.
// 모든 조건이 충족되면, "[이름]님의 나이는 [나이]세 입니다." 형식의 문자열을 반환합니다.
// function formatUserInfo({ name, age = 20 }) {
//     // 💡 매개변수 패턴을 완성하세요
//     // 1. name 방어 코드 및 즉시 종료 (return 활용)
//     if (!name) {
//         return "이름을 알 수 없습니다.";
//     }

//     // 2. 최종 결과 반환
//     return `${name}님의 나이는 ${age}세 입니다.`;
// }

// // 테스트
// console.log(formatUserInfo({ name: "김토스", age: 30 })); // 결과: "김토스님의 나이는 30세 입니다."
// console.log(formatUserInfo({ name: "박토스" })); // 결과: "박토스님의 나이는 20세 입니다."
// console.log(formatUserInfo({ age: 25 })); // 결과: "이름을 알 수 없습니다."

// 과제 3: 나머지 매개변수(Rest Parameter) 활용
// 첫 번째 인자를 시작 값으로 사용하고, 나머지 모든 인자들을 더하여 최종 합계를 구하는 함수 sumAll을 완성하세요.
// 요구 사항:
// 함수는 첫 번째 숫자 startNum을 받습니다.
// 그 외의 모든 인자들은 나머지 매개변수(...)를 사용하여 하나의 배열로 묶어야 합니다.
// 묶인 배열과 startNum을 합쳐 최종 합계를 반환해야 합니다. (제공된 .reduce()를 활용하여 구현)
// function sumAll(startNum, ...rest) {
//     // 💡 나머지 매개변수 패턴을 완성하세요
//     // rest 배열을 사용하여 startNum을 포함한 총합을 구하세요..
//     // for (const i of rest) {
//     //     startNum += i;
//     // }
//     // return startNum;
//     return rest.reduce((acc, num) => acc + num, startNum);
// }

// // 테스트
// console.log(sumAll(10, 5, 20)); // 결과: 10 + 5 + 20 = 35
// console.log(sumAll(100, 50, 25, 5, 1)); // 결과: 100 + 50 + 25 + 5 + 1 = 181

// // let nums = [3, 5, 11, 14, 15];
// // const res = nums.reduce((x, y, a, b) => {
// //     console.log("x:", x, "y:", y, "a:", a, "b:", b);
// //     // console.log(res);
// //     //return x + y;
// // }, 0);
// // console.log("res", res);

// 과제 4: 콜백 함수를 활용한 비동기 처리
// 비동기 함수 asyncOperation이 성공적으로 완료되었을 때, 그 결과를 콜백 함수를 통해 출력하도록 코드를 완성하세요.
// 요구 사항:
// asyncOperation 함수는 두 개의 인자: data (처리할 데이터)와 callback (처리 후 실행할 함수)을 받습니다.
// 함수 내부에서는 setTimeout을 사용하여 2초 후에 비동기 작업이 완료된 것처럼 시뮬레이션합니다.
// 작업이 완료되면, 성공 메시지와 함께 처리된 데이터(예: "데이터 처리 완료: [data]")를 callback 함수에 인자로 전달하여 호출해야 합니다.

// const asyncOperation = (data, callback) => {
//     // 2초 후에 아래 블록이 실행됩니다.
//     setTimeout(() => {
//         const resultMessage = `데이터 처리 완료: ${data}`;
//         // 💡 결과를 callback 함수에 전달하여 호출하세요.
//         callback(resultMessage);
//     }, 2000);
// };

// // 콜백 함수 정의 및 asyncOperation 호출
// asyncOperation("핵심 정보", (message) => {
//     // 💡 message를 콘솔에 출력하는 코드를 작성하세요.
//     console.log(message);
// });

// console.log("비동기 작업 요청을 보냈습니다. 2초 후 결과가 나옵니다.");

// // //올바른방식
// // const add = (a, b, callback) => {
// //     setTimeout(() => {
// //         callback(a + b);
// //     }, 1000);
// //     console.log("add함수실행");
// // };

// // add(10, 20, (result) => {
// //     console.log("10과20의합계", result);
// // });

// ### 과제 5: 재귀 함수를 이용한 카운트 다운

// 숫자 n을 인자로 받아, n부터 1까지 순서대로 숫자를 출력한 후 "발사!"를 출력하는 `countDown` 함수를 재귀 함수로 완성하세요.

// **요구 사항:**

// - 함수 내부에서 자기 자신을 호출하는 **재귀 호출**을 사용합니다.
// - 종료 조건(Base Case)은 숫자가 0이 될 때이며, 0이 되면 `"발사!"`를 출력하고 함수를 종료합니다.
// - 숫자가 0보다 클 경우, 현재 숫자를 출력하고 **`n - 1`*을 인자로 다시 `countDown` 함수를 호출합니다.
function countDown(param) {
    // if (param === 0) {
    //     console.log("발사");
    //     return;
    // }
    // console.log(param);
    // countDown((param -= 1));
    param === 0 ? console.log("발사") : (console.log(param), countDown(param - 1));
}
// const countDown = n => n === 0 ? console.log("발사") : (console.log(n), countDown(n - 1));
countDown(5);
