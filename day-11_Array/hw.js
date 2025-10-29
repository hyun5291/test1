// ### 👨🏻‍🏫 문제 1: forEach()와 map()의 차이 이해

// 다음 배열 `data`에 대해 두 가지 연산을 수행합니다. 두 코드의 실행 결과와,
// 특히 `forEach()`가 새 배열을 반환하지 않고 원본 배열을 수정하는 경우를 설명하세요.

let data = [10, 20, 30];
let mapResult = [];
let forEachResult = [];

// A. map() 사용
mapResult = data.map((item) => item * 2);

// B. forEach()를 사용하여 '새 배열'을 생성하려 시도
data.forEach((item) => {
    forEachResult.push(item * 2);
});

console.log("===== 문제 1 결과 예측 =====");

console.log("1) mapResult:" /* 예측 */); // [20,40,60]
console.log("2) forEachResult:" /* 예측 */); //[20,40,60]

// 3) map()과 forEach()의 주요 차이점은 무엇인가요? (반환값, 원본 배열 수정 여부)
// 답변: 반환값 : map은있음, forEach는없음.
// 원본배열수정여부는 인자함수에서 원본배열에 push pop unshift shift 같은
// 배열을 수정가능한 메서드를 실행하지않으면 없다

///////////////////////////////////////////////////////////////////////////////////////////////////
// 👨🏻‍🏫 문제 2: filter()와 find()의 동작 방식 비교
// 다음 배열에서 조건(x > 10)을 만족하는 요소를 찾을 때, filter()와 find()가 반환하는 값의 차이를 설명하세요.

let nums = [5, 12, 8, 15, 20];

let filtered = nums.filter((x) => x > 10);
let found = nums.find((x) => x > 10);

console.log("===== 문제 2 결과 예측 =====");

console.log("1) filtered:" /* 예측 [12,15,20]*/, filtered);
// 이유: 요소가 10보다 큰 것들의 요소들로 배열 반환.

console.log("2) found:" /* 예측 [12]*/, found);
// 이유: 찾으면 중단

// 3) find()가 filter()와 달리 '순회를 멈추는 시점'은 언제인가요?
// 답변: 조건에 true 반환시점.

///////////////////////////////////////////////////////////////////////////////////////////////////
// ### 👨🏻‍🏫 문제 3: every(), some() 및 성긴 배열 (Sparse Array) 처리

// 다음 성긴 배열을 순회할 때, `forEach()`, `every()`, `some()`의 동작을 비교하고 결과를 예측하세요.

let sparseArray = [1, , 3]; // 인덱스 1은 빈 슬롯 (empty slot)

let forEachCount = 0;
sparseArray.forEach((item) => {
    forEachCount++;
});

let everyResult = sparseArray.every((item) => item !== undefined);
// every()는 모든 요소가 undefined가 아닐 때만 true를 반환?

let someResult = sparseArray.some((item) => item === undefined);
// some()은 undefined인 요소가 하나라도 있으면 true를 반환?

console.log("===== 문제 3 결과 예측 =====");

console.log("1) forEachCount:" /* 예측 3*/, forEachCount);
// 이유: 배열의 길이가 3이라 예측했으나 2로 나옴. forEach()에서 함수는 빈슬롯은 건너뛴다 .

console.log("2) everyResult:" /* 예측 false*/, everyResult);
// 이유: empty가 undefined인줄 알았으나 결과 true. empty와 undefined는 틀리다.

console.log("3) someResult:" /* 예측 false*/, someResult);
// 이유: 위에 every를 해보니 true가나옴.. empty가 undefined 가 아닌걸로 함.

//결론 forEach,every,some에서 요소가 empty면 함수실행안하고 건너뛴다.
//번외
let sparseArray_spread = [...sparseArray];
console.log(sparseArray); //[1, 비어 있음, 3]
console.log(sparseArray_spread); //[1, undefined, 3]
//스프레드연산자로 새배열 생성시 undefined로 지정되며 건너뛰지 않게됨.
