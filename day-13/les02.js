//콜백함수
//다른함수에 인자로 전달되는함수
//쉽게말해 실행을 위임받아 "나중에 실행될 함수라는뜻"입니다.

//Array.map(()=>{});  ()=>{} 이부분이 콜백함수

//-호출의 주체: 콜백함수를 전달받은 외부 함수가 특정 시점이나 특정 조건에서 콜백함수를 실행합니다.(호출)
//-사용 이유: 어떤 작업이 완료된 후에 실행되어야하는 코드를 지정하거나, 비동기적으로 처리되는 작업의
// 결과를 다루기 위해사용됩니다.

const a = () => {
    // console.log(arguments);
    console.log("A");
};

const b = () => {
    console.log("B");
};

a(b); //b: 콜백, 콜백함수라고 부릅니다. 함수가 실행될떄인수/인자로 들어가는 또다른 함수를 콜백이라 부릅니다.
//위함수호출결과:A

const c = (callback) => {
    console.log("C");
    callback();
};

const d = () => {
    console.log("D");
};

c(d);

const printDone = () => {
    console.log("작업완");
};

const runAfter = (callback) => {
    console.log("작업시작==");
    callback();
    console.log("작업완료==");
};

runAfter(printDone);

//잘못된방식

const sum = (x, y) => {
    setTimeout(() => {
        //console.log("setTimeout실행");
    }, 1000);
    //sum 함수자체는 아무것도 반환하지 않으므로 undefined가 나옵니다.
    //console.log("sum함수실행");
};

console.log(sum(10, 20));

sum(10, 30, (result) => {
    //console.log("10과30의합계", result);
});

//올바른방식
const add = (a, b, callback) => {
    setTimeout(() => {
        callback(a + b);
    }, 1000);
    //console.log("add함수실행");
};

add(10, 20, (result) => {
    //console.log("10과20의합계", result);
});

//2. 재귀 함수
//재귀란 함수 내부에서 자기 자신을 다시 호출하는 프로그래밍 기법입니다.

//이는 반복되는 문제를 해결할떄 유용합니다. 마치 거울을 서로 마주보고 있을때 끝없이 상이 비치는것과 같다.

//가장중요주의사항 : 종료조건
//재귀 호출은 무한히 반복될수 있으므로 함수가 멈출수 있는 조건식(base case)를 반드시 작성해야함.
//이조건이 없으면 프로그램이 멈추지 않고, 시스템 메모리를 초과하여 오류(stack overflow) 발생합니다.

let i = 0;
const recursiveLoop = () => {
    console.log(`현재i값:${i}`);
    i += 1;
    //종료조건 : i가5보다 작을때만 자기자신호출
    if (i < 5) {
        recursiveLoop();
    }
    //i가 5가되는순간 더이상 호출x 함수종료
};

recursiveLoop();

//재귀는위계구조(트리,리스트 등)에서 뿌리(root)를 찾아올라갈떄 매우 강력합니다.
//제시된 getRootUser 예제가 이경우입니다.

const userA = { name: "A", parent: null };
const userB = { name: "B", parent: userA };
const userC = { name: "C", parent: userB };
const userD = { name: "D", parent: userC };

const getRootUser = (user) => {
    console.log(user.name);

    //종료조건:user.parent가 null인경우 (가장 상위요소)
    if (user.parent) {
        //재귀호출 : 부모 속성이 있으면, 부모 속성을 인자로 다시 함수 호출

        return getRootUser(user.parent);
    }
    // Root에 도달하면 해당 user 객체를 반환하며 함수 체인 종료
    return user;
};

const root = getRootUser(userD);

console.log(`가장 최상위 사용자:${root.name}`);
