// 배열
// 배열은 값의 순서가 있는 집합이며, 각 값을 요소라고 부르며 각 요소에는 배열에서 차지하는 위치를 나타내는 숫자인 인덱스가 있습니다.
// 자바스크립트 배열에는 타입이 없습니다. 배열 요소는 어떤 타입이든 상관없고, 배열 하나에서 여러 타입이 섞여 있어도 괜찮습니다.
// 배열 요소에 객체나 다른 배열을 써도 상관없으므로 객체로 이루어진 배열이나 배열로 이루어진 배열 같은 복잡한 데이터 구조를 만들 수도 있습니다.
// 배열의 첫 번째 요소의 인덱스는 1이 아니라 0으로 시작합니다.

// 자바스크립트 배열은 동적입니다.
// 필요한 만큼 배열의 크기가 커지거나 작아질 수 있고, 배열을 생성할 때 고정된 크기를 선언하거나 크기가 변할 때 배열을 재할당할 필요가 없습니다.
// 자바스크립트는 성긴 배열(sparse)을 허용합니다. 즉 요소의 인덱스가 꼭 이어질 필요가 없고, 그 사이에 값이 없어도 된다 혹은 갭이 있어도 된다.

// 1. 배열 생성
// - 배열 리터럴
// - 이터러블(반복 가능한) 객체의 분해 연산자 ... 적용
// - Array() 생성자
// - Array.of()와 Array.from() 팩토리 메서드

// 1.1 배열 리터럴
// 배열을 만드는 가장 단순한 방법은 배열 리터럴입니다.
// 배열 리터럴은 배열 요소를 대괄호 안에서 콤마로 구분한 리스트 형태입니다.

let empty = []; // 요소가 없는 배열
let nums = [1, 2, 3, 4, 5]; // 타입이 숫자인 요소가 5개 있는 배열
let mix = [1.1, true, "문자열 데이터"]; // 타입이 다른 요소가 3개인 배열

let base = 1024;
let table = [base, base + 1, base + 2, base + 3];
console.log(table);

// 배열 리터럴 안에 객체 리터럴이나 다른 배열 리터럴을 써도 됩니다.

let a = [
    [1, { x: 1, y: 2 }],
    [2, { x: 3, y: 4 }],
];

// 배열 리터럴에 콤마를 연속해서 썼는데, 그 사이에 값이 없으면 성긴 배열이 만들어집니다.
let b = [, , ,]; // 값을 생략한 위치에 실제로 배열 요소가 존재하지는 않지만, 검색하면 undefined가 반환됩니다.
let count = [1, , 3]; // 인덱스 0과 2에는 요소가 있지만, 인덱스 1에는 요소가 없습니다.
let undefs = [, ,]; // 요소가 없지만 길이가 2인 배열

// 마지막 쉼표 뒤에 아무것도 오지 않으면, 배열 길이를 계산할 때 해당 슬롯은 포함되지 않습니다.
console.log(b.length); // 3 => 쉼표(,)를 사용하여 배열을 선언할 때, 배열의 길이는 마지막 쉼표 뒤에 요소가 없으면 카운트되지 않습니다.
console.log(count.length); // 3
console.log(undefs.length); // 2 => 쉼표(,)를 사용하여 배열을 선언할 때, 배열의 길이는 마지막 쉼표 뒤에 요소가 없으면 카운트되지 않습니다.

// 1.2 분해 연산자
// 분해 연산자 ...를 써서 배열 리터럴 안에 다른 배열 요소를 넣을 수 있습니다.

let c = [1, 2, 3];
let d = [0, ...c, 4]; // d == [0, 1, 2, 3, 4]

// 분해 연산자 같은 경우에는 배열을 얕게(shallow) 복사할 때 유용합니다.

let original = [1, 2, 3];
let copy = [...original];

console.log("========== 테스트 01 ==========");
console.log(original); // [1, 2, 3]
console.log(copy); // [1, 2, 3]
console.log(original === copy); // false

// 1.3 Array() 생성자
// - 인자 없이 호출
let newArr1 = new Array(); // 요소가 없는 빈 배열을 생성하며 배열 리터럴 []과 동등합니다.

// - 배열 길이를 나타내는 숫자 인자 하나로 호출
let newArr2 = new Array(5); // 지정된 길이를 가진 배열을 생성합니다. 배열 요소가 몇 개인지 미리 알고 있으면 해당 방법을 사용할 수 있습니다.

// - 배열 요소를 두 개 이상 쓰거나 숫자가 아닌 요소를 하나만 넘겨 호출
let newArr3 = new Array(5, 4, 3, 2, 1, "문자열 데이터 01", "문자열 데이터 02"); // 다음과 같이 사용하면 생성자의 인자가 새 배열의 요소가 됩니다.

console.log(newArr1);
console.log(newArr2);
console.log(newArr3);

// 1.4 Array.of()
// Array() 생성자를 숫자 인자 하나만 넘겨 호출하면 길이가 그 숫자인 배열이 생성되는 걸 확인했습니다.
// 숫자 인자가 하나 이상 있으면 이들 각각을 요소로 취급하여 배열을 생성하는 것도 확인하였습니다.
// 따라서 Array() 생성자로는 숫자 요소가 하나만 있는 배열은 생성할 수 없습니다.

Array.of(); // []: 인자가 없으므로 빈 배열
Array.of(10); // [10]: 숫자 인자 하나만 있어도 됩니다.
Array.of(1, 2, 3); // [1, 2, 3]

// 1.5 Array.from()
// 이 메서드는 첫 번째 인자로 이터러블(반복 가능한) 객체나 배열 비슷한 객체(유사 배열: 배열처럼 보이지만 실제로는 객체인 데이터)를 받으며,
// 해당 객체의 요소로 새 배열을 만들어 변환합니다.
// Array.from(iterable)은 분해 연산자를 사용한 [...iterable]과 동등합니다.

let copy2 = Array.from(original);
// let copy2 = [...original]
console.log(copy2); // [1, 2, 3]

// Array.from()이 중요한 이유는 배열 비슷한 객체(유사 배열)를 진정한 배열로 바꾸는 방법이기 때문입니다.
// 배열 비슷한 객체란 숫자인 length 프로퍼티가 있고, 이름이 정수인 프로퍼티에 값이 저장된 객체를 말합니다.

// Array.from()은 선택 사항으로 두 번째 인자를 받습니다.
// 두 번째 인자로 함수를 전달하면 새 배열을 생성할 때, 소스 객체의 각 요소를 이 함수에 전달하고 반환 값을 배열에 저장합니다.

// 배열과 문자열은 가장 광범위하게 쓰이는 내장 이터러블 입니다.
// 이 부분은 암기해주시면 좋습니다.

let str = "Hello";
let arr = Array.from(str, function (char, index) {
    return char + index;
});

console.log("========== Array.from 테스트 ==========");
console.log(str); // Hello
console.log(arr); // ["H0", "e1", "l2", "l3", "o4"]

// 2. 배열 요소 읽기와 쓰기
// 배열 요소에 접근할 때는 [] 연산자를 사용합니다.
// 대괄호 왼쪽에는 배열 참조가 있어야 합니다.
// 대괄호 안에는 양의 정수로 평가되는 표현식이 있어야 합니다.

let a = ["world"]; // 요소가 하나 있는 배열
let value = a[0]; // 인덱스 0을 읽습니다.
a[1] = 3.14; // 인덱스 1에 할당됩니다.

console.log(value); // world
console.log(a); // ['world', 3.14]

let i = 2;
a[i] = 3; // 인덱스 2에 3을 할당합니다.
a[i + 1] = "hello"; // 인덱스 3에 "hello" 값이 할당됩니다.

console.log(a); // ['world', 3.14, 3, 'hello']

a[a[i]] = a[0]; // 인덱스 0과 2를 읽은 다음, 인덱스 3에 값을 할당합니다.
console.log(a); // ['world', 3.14, 3, 'world']

let b = [true, false]; // 이 배열은 인덱스 0과 1에 요소가 있습니다.
console.log(b[2]); // undefined: 이 인덱스에는 요소가 없습니다.
console.log(b[-1]); // undefined: 대괄호 안에는 양의 정수로 평가되는 표현식이 있어야 합니다.

// 3. 성긴 배열
// 성긴 배열은 인덱스가 연속적이지 않은 배열입니다.
// 일반적으로 배열의 length 프로퍼티는 배열에 포함된 요소의 갯수입니다.
// 하지만 성긴 배열의 경우, length 프로퍼티의 값이 요소 갯수보다 큽니다.

let c = new Array(5); // 요소는 없지만, 배열의 길이가 5인 배열. c.length는 5이다.
a = []; // 요소가 없고, length가 0인 배열
a[1000] = 0; // 요소는 하나를 추가하지만, 길이는 1001로 만드는 할당

let a1 = [,]; // 이 배열은 요소가 없고, 길이는 1이다.
let a2 = [undefined]; // 이 배열에는 undefined 요소가 하나 있습니다.

console.log("========== a1 조회 ==========");
console.log(a1); // [empty]
console.log(a1.length); // 1

console.log("========== a2 조회 ==========");
console.log(a2); // [undefined]
console.log(a2.length); // 1

// 배열 길이
// [].length => 배열의 길이는 0이다. 왜냐하면 배열 안에 요소가 없기 때문입니다.
// ["a", "b", "c"].length => 배열의 길이는 3이다. 가장 큰 인덱스는 2이고, 길이는 3입니다.

let test = [1, 2, 3, 4, 5]; // test 배열의 길이는 5입니다.

test.length = 3;
console.log(test); // [1, 2, 3]: test는 이제 [1, 2, 3] 입니다.

test.length = 0;
console.log(test); // []: 요소 전체를 삭제합니다. test는 [] 입니다.

// 빈 배열: 빈 배열은 길이가 0인 배열입니다. 요소가 존재할 슬롯(공간) 자체가 전혀 없습니다.
// 성긴 배열에서의 empty: 요소가 비어있는 슬롯은 배열이 생성될 때 쉼표(,)를 사용하여 슬롯(공간)을 건너뛴 경우에 발생합니다.
//                    슬롯 자체는 존재하지만, 해당 슬롯에 어떤 값도 할당된 적이 없습니다.

// 4. 배열 요소 추가와 삭제
let d = []; // 빈 배열로 시작합니다.
d[0] = "zero"; // 요소를 추가합니다.
d[1] = "one"; // 요소를 추가합니다.

let e = []; // 빈 배열로 시작합니다.
e.push("zero"); // 배열 마지막에 값을 추가합니다. e = ["zero"]
e.push("one", "two"); // 값을 두 개 더 추가합니다. e = ["zero", "one", "two"]

// push()는 e[e.length]에 값을 할당하는 것과 같습니다.

// 배열 순회
let letters = [..."HELLO, WORLD!"];
console.log(letters);

let string = "";
for (let letter of letters) {
    string += letter;
}
console.log(string); // HELLO, WORLD!

let everyother = "";
for (let [index, letter] of letters.entries()) {
    if (index % 2 === 0) everyother += letter;
}
console.log(everyother); // HLO OL!

// forEach()도 배열을 순회하는 좋은 방법 중 하나입니다.
// 이 메서드는 for 루프의 변형이 아니라 배열 순회를 함수형으로 바꾼 배열 메서드입니다.
// forEach()는 전달받은 함수를 각 배열 요소에서 호출합니다.

let uppercase = "";
let greetings = [..."hello, world!"];

greetings.forEach((greeting, index) => {
    // 화살표 함수 문법을 사용했습니다. (함수 파트에서 배워볼 예정)
    uppercase += greeting.toUpperCase();
    console.log(greeting, index);
});
console.log(uppercase); // HELLO, WORLD!

let animals = ["호랑이", "사자", "악어", "곰", "펭귄", "늑대", "여우", "코알라", "캥거루"];
// forEach 메서드의 첫 번째 인자에 함수를 선언한다.
// => 선언한 함수의 첫 번째 요소에는 반복시킬 배열의 요소를 어떤 식별자로 활용할 것인지?,
// 두 번째 요소는 첫 번째 인자 값의 인덱스 번호를 기입한다.
animals.forEach((animal, index) => {
    console.log(animal, index);
});

// forEach()는 배열을 순서대로 순회하며 배열 인덱스를 함수의 두 번째 인자로 전달합니다.
// for-of 루프와 달리 forEach()는 성긴 배열을 인식하고,
// 존재하지 않는 요소에 대해서는 함수를 호출하지 않습니다.

let test1 = [1, 2, 3];
delete test1[1];

console.log("delete 메서드가 동작한 직후, test1: ", test1); // [1, empty, 3]
console.log("test1 배열의 길이: ", test1.length); // 3

test1.forEach((item) => {
    console.log(item); // 1 그리고 3만 출력
});

for (let item of test1) {
    console.log(item); // 1, undefined, 3 출려
}

let test2 = [1, 2, 3];
test2[1] = undefined;

console.log("test2", test2); // [1, undefined, 3]
console.log("test2 배열의 길이: ", test2.length); // 3
test2.forEach((item) => {
    console.log(item); // 1, undefined, 3
});

// 배열 메서드

// 지금까지는 배열과 관련된 기본적인 자바스크립트 문법에 집중을 했다면,
// 이제부터는 가장 자주 사용되는 Array 클래스에 정의된 메서드를 공부해보도록 하겠습니다.

// - 배열 요소를 순회하는 이터레이터 메서드, 이들은 일반적으로 각 요소에 대해 함수를 호출합니다.
// - 배열의 앞이나 뒤에 요소를 추가하거나 제거하는 스택, 큐 메서드
// - 큰 배열을 추출, 삭제, 삽입, 충당(fill), 복사하는 하위 배열 메서드
// - 배열을 검색하고 정렬하는 메서드

// 1. 배열 이터레이터 메서드
// 이터레이터 메서드는 배열 요소를 순서대로 함수에 전달하는 방식으로 동작하며 배열 요소를 순회, 변환, 필터, 체크, 축소(reduce)할 수 있습니다.
// 이터레이터 메서드는 모두 첫 번째 인자로 함수를 받으며, 각 배열 요소(또는 일부 요소)에 대해 그 함수를 한 번씩 호출합니다.
// 성긴 배열이라면, 존재하지 않는 요소에 대해서는 함수를 호출하지 않습니다.
// 대부분의 경우, 이터레이터 메서드는 배열 요소의 값, 인덱스, 배열 자체 3가지 인자를 받습니다.

// 1.1 forEach() => "각각의 요소를 순회하는 반복문이다"라고 이해하시면 좋습니다.
// forEach() 메서드는 배열을 순회하며 각 요소에 함수를 호출합니다.

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

// 배열 요소의 합을 계산합니다.
nums.forEach((num) => {
    // sum = sum + num;
    sum += num;
});
console.log(sum); // 55

// 배열의 요소를 각각 증가시킵니다.
nums.forEach((num, index, arr) => {
    nums[index] = num + 1;
    // console.log("arr는 forEach 함수의 세 번째 인자: ", arr);
});
console.log(nums); // [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

// forEach()에서 모든 요소를 함수에 전달하기 전에 반복을 멈추는 방법은 없습니다.
// 즉, 일반적인 for 루프에 사용되는 break 문과 동등한 수단이 없습니다.

// 1.2 map()
// map() 메서드는 각 배열 요소를 함수에 전달해 호출하며, 그 함수가 반환하는 값으로 이루어진 배열을 반환합니다.
let nums2 = [1, 2, 3, 4, 5];

const res = nums2.map((num) => {
    return num * num;
});
console.log(nums2); // [1, 2, 3, 4, 5]
console.log(res); // [1, 4, 9, 16, 25] => num을 받아 num * num을 반환합니다.

// map()에 전달하는 함수는 forEach()에 전달하는 함수와 같은 방법으로 호출됩니다.
// 하지만 map() 메서드에 전달하는 함수는 값을 반환해야 합니다.
// map()은 새로운 배열을 반환하며 기존 배열은 수정하지 않습니다.

// 성긴 배열이라면 존재하지 않는 요소에 대해서는 함수를 호출하지 않지만
// 반환된 배열 역시 같은 위치에 갭이 있으며 길이 또한 같습니다.

// 1.3 filter()
// filter() 메서드는 기존 배열의 일부만 포함하는 부분 집합을 반환합니다.
// 전달하는 함수를 기준으로 하며, 이 함수는 true 또는 false를 반환합니다.
// 반환 값이 true이거나 true로 변환될 수 있는 값이면, 해당 요소는 반환되는 배열에 포함됩니다.

let nums3 = [10, 20, 30, 40, 50];
const res2 = nums3.filter((num) => {
    return num < 30; // 30 미만의 값만 추출
});

const res3 = nums3.filter((num, index) => {
    return index % 2 === 0; // 인덱스가 짝수인 값만 추출
});

console.log("res2: ", res2);
console.log("res3: ", res3);

// filter()는 성긴 배열에서 존재하지 않는 값은 건너뛰며, 반환하는 배열은 항상 빽빽한 배열입니다.

// 1.4 find()와 findIndex()
// find()와 findIndex() 메서드는 판별 함수에서 true 같은 값을 반환하는 요소를 찾아 배열을 순회한다는 점은 filter()와 같습니다.
// 하지만 filter()와 달리 이들 메서드는 기준을 만족하는 첫 번째 요소를 찾는 즉시 순회를 멈춥니다.
// 만족하는 요소를 찾으면 find()는 그 요소를, findIndex()는 그 요소의 인덱스를 반환합니다.
// 만족하는 요소를 찾지 못하면, find()는 undefined를, findIndex()는 -1을 반환합니다.

let nums4 = [1, 2, 3, 4, 5, 10];
const res4 = nums4.findIndex((num) => {
    return num === 3;
});

const res5 = nums4.findIndex((num) => {
    return num < 0;
});

console.log("res4: ", res4); // 2 => 값 3은 인덱스 2에 있습니다.
console.log("res5: ", res5); // -1 => 배열에는 음수가 없습니다.

const res6 = nums4.find((num) => {
    return num % 5 === 0;
});

const res7 = nums4.find((num) => {
    return num % 7 === 0;
});

console.log("res6: ", res6); // 5 => 5의 배수
console.log("res7: ", res7); // undefined => 이 배열에는 7의 배수가 없습니다.

// 1.5 every()와 some()
// every()와 some() 메서드는 배열 요소에 판별 함수를 적용하고 결과에 따라 true 또는 false를 반환합니다.
// every() 메서드는 판별 함수가 배열의 모든 요소에 대해 true를 반환할 때만 true를 반환합니다.

let nums5 = [1, 2, 3, 4, 5];
const res8 = nums5.every((num) => {
    return num < 10;
});

const res9 = nums5.every((num) => {
    return num % 2 === 0;
});

console.log("res8: ", res8); // true => 모든 값이 10 미만입니다.
console.log("res9: ", res9); // false => 짝수가 아닌 값이 있습니다.

// some() 메서드는 배열 요소 중 판별 함수가 true를 반환하는 것이 하나라도 있으면 true를 반환하며,
// 요소 전체가 false를 반환할 때만 false를 반환합니다.

let nums6 = [1, 2, 3, 4, 5];

const res10 = nums6.some((num) => {
    return num % 2 === 0;
});
const res11 = nums6.some(isNaN);

console.log("res10: ", res10); // true: nums6에는 짝수가 있습니다.
console.log("res11: ", res11); // false: nums6에는 NaN은 없습니다.

// every()와 some()은 자신이 어떤 값을 반환할지 확실해지는 순간 순회를 멈춥니다.

// some()은 판별 함수가 true를 반환하는 즉시 true를 반환하므로
// (마지막 요소를 제외한) 모든 요소가 false를 반환할 때만 배열 전체를 순회합니다.

// every()는 반대로 판별 함수가 false를 반환하는 즉시 false를 반환하므로
// (마지막 요소를 제외한) 모든 요소가 true를 반환할 때만 배열 전체를 순회합니다.

// 1.6 reduce()와 reduceRight()
// reduce()와 reduceRight() 메서드는 제공하는 함수를 사용해 배열 요소를 값 하나로 만듭니다.
// reduce()는 인자를 두 개를 받습니다.
// 첫 번째는 '축소' 동작을 행하는 함수입니다. 이 함수가 하는 일은 어떤 방식으로든 값 두 개를 받아서 하나를 반환하는 겁니다.
// 두 번째 인자는 선택 사항이며, 함수에 전달할 초깃값입니다.

// reduce()에 사용하는 함수는 forEach()와 map()에 사용하는 함수와는 다릅니다.
// 값, 인덱스, 배열 그 자체는 각각 두 번째, 세 번째, 네 번째 인자로 전달됩니다.
// 첫 번째 인자는 여태까지 행한 "축소" 작업의 결과가 할당됩니다.
// 함수를 처음 호출할 때는 그동안 행한 작업이 없으니 reduce()의 두 번째 인자로 전달한 초깃값을 사용합니다.

let nums = [1, 2, 3, 4, 5];

const res = nums.reduce((acc, num, index, arr) => {
    console.log("acc: ", acc); // acc => 0
    console.log("num: ", num); // num => 1, 2, 3, 4, 5
    return acc + num;
}, 0);
console.log(res); // 15

const res2 = nums.reduce((acc, num) => {
    return acc * num;
}, 1);
console.log(res2); // 120

let num2 = [10, 2000, 3, 43, 6];
const res3 = num2.reduce((acc, num) => {
    if (acc > num) {
        return acc;
    } else {
        return num;
    }
});
console.log(res3); // 2000 => 해당 배열에서 가장 큰 값을 조회

const res4 = num2.reduce((acc, num) => {
    if (acc > num) return acc;
    else return num;
});
console.log("res4: ", res4); // 2000 => 해당 배열에서 가장 큰 값을 조회

const res5 = num2.reduce((acc, num) => (acc > num ? acc : num));
console.log("res5: ", res5); // 2000 => 해당 배열에서 가장 큰 값을 조회

// reduceRight()는 reduce()와 마찬가지지만, 오른쪽에서 왼쪽으로 진행한다는 점이 다릅니다.
const letters = ["a", "b", "c", "d"];
const res6 = letters.reduceRight((acc, cur) => acc + cur);
console.log(res6); // dcba

// 1.7 flat()과 flatMap()을 사용한 배열 평탄화
// flat() 메서드는 기존 배열과 같은 요소로 이루어진 "평탄한 새 배열" 즉, 중첩되지 않은 새 배열을 반환합니다.
// 인자 없이 flat()을 호출하면 한 단계만 평탄화합니다. a라는 원래 배열에 b라는 배열 요소가 있었다면, b는 평탄화되지만
// b 안에서 다시 c 배열이 있었다면, c는 평탄화되지 않습니다.
// 평탄화 레벨을 늘리려면 flat()에 숫자를 인자로 넘겨주면 됩니다.

let arr = [1, [2, 3]];

const res7 = arr.flat();
console.log(res7); // [1, 2, 3]

let arr2 = [1, [2, [3, 4]]];
const res8 = arr2.flat(1);
const res9 = arr2.flat(2);
const res10 = arr2.flat(3);
const res11 = arr2.flat(4);
const res12 = arr2.flat();

console.log("res8: ", res8); // => [1, 2, [3, 4]]
console.log("res9: ", res9); // => [1, 2, 3, 4]
console.log("res10: ", res10); // => [1, 2, 3, 4]
console.log("res11: ", res11); // => [1, 2, 3, 4]
console.log("res12: ", res12); // => [1, 2, [3, 4]]

let phrases = ["hello world", "the definitive guide"];
// let words = phrases.flatMap((phrase) => {
//     console.log("phrase: ", phrase);
//     console.log(phrase.split(" ")); // ["hello", "world", 'the', 'definitive', 'guide']
// });
// console.log(words);
let words = phrases.flatMap((phrase) => phrase.split(" "));
console.log(words);

// 1.8 concat()으로 배열 병합
// concat() 메서드는 기존 배열의 요소를 포함하고 그 뒤에 concat()의 인자를 포함하는 새 배열을 만들어 반환합니다.
// 인자에 배열이 아니라 요소가 들어가 있다면, 그 요소를 추가합니다.
// 하지만 concat()은 배열의 배열을 재귀적으로 평탄화하지는 않습니다.
// concat()은 기존 배열을 수정하지 않습니다.

let arr3 = [1, 2, 3];

const res13 = arr3.concat(4, 5);
console.log(res13); // [1, 2, 3, 4, 5]

const res14 = arr3.concat([4, 5], [6, 7]);
console.log(res14); // [1, 2, 3, 4, 5, 6, 7]

const res15 = arr3.concat(4, [5, [6, 7]]);
console.log(res15); // [1, 2, 3, 4, 5, [6, 7]]

console.log(arr3); // [1, 2, 3]

// 4. 스택과 큐 메서드
// push()와 pop() 메서드는 배열을 스택처럼 다루는 메서드입니다.
// push() 메서드는 배열의 끝에 하나 이상의 새 요소를 추가하고 새 길이를 반환합니다.
// push() 메서드는 concat()과 달리 배열 인자를 평탄화하지 않습니다.
// pop() 메서드는 그 반대입니다. 배열의 마지막 요소를 꺼내서 반환하며 배열 길이를 줄입니다.
// 두 메서드는 모두 기존 배열을 수정합니다.

let stack = []; // stack => [];

stack.push(1, 2); // stack => [1, 2]
console.log("stack: ", stack); // => [1, 2]
console.log("stack.pop(): ", stack.pop()); // => 2

// 이 시점의 stack은 => [1]

stack.pop(); // 이 시점의 stack은 => []
console.log("stack: ", stack); // []
console.log("stack.pop(): ", stack.pop()); // undefined

// stack.push(3); // stack => [1, 3]
// stack.pop(); // stack => [1]
// stack.push([4, 5]); // stack => [1, [4, 5]]
// stack.pop(); // stack => [1]
// stack.pop(); // stack => []

// unshift()와 shift() 메서드는 push()와 pop()과 거의 비슷하지만 배열의 마지막이 아니라 앞 부분에서 이루어진다는 것이 다릅니다.
// unshift()는 배열의 시작 부분에 요소를 추가하고, 기존의 배열 요소를 뒤로 밀고 새 길이를 반환합니다.
// shift()는 배열의 첫 번째 요소를 꺼내 반환하고, 기존의 배열 요소를 앞으로 당깁니다.

let queue = []; // queue => []
queue.push(1, 2); // queue => [1, 2]
console.log(queue); // [1, 2]

queue.unshift(100, 200);
console.log(queue); // unshift(300, 400) ==>  [100, 200, 1, 2] <== push(3, 4)

queue.unshift(300, 400);
console.log(queue); // [300, 400, 100, 200, 1, 2]

queue.shift(); // queue => [2], 1을 반환
queue.push(3); // queue => [2, 3]
queue.shift(); // queue => [3], 2를 반환
queue.shift(); // queue => [], 3을 반환
