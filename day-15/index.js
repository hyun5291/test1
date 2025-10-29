function a() {
    console.log("A");
}
function b() {
    console.log("B");
}

//순서동작 동기
a();
b();

//A
//B

function a1() {
    setTimeout(() => {
        console.log("A1");
    }, 1000);
}

function b1() {
    console.log("B1");
}

a1();
b1();
//B1
//A1

//예) A라는 값이 출력된 후에 B라는 값이 출력될수있도록 보장하려면?
function a2() {
    setTimeout(() => {
        console.log("A2");
    }, 1000);
}

function b2() {
    console.log("B2");
}
a2(function () {
    b2();
});
//아래와같음
const fn = function () {
    b2();
};
a2(fn); //fn 실행안함 a2(fn());라고써야실행

//즉결함수처럼도가능
a2(
    (function () {
        b2();
    })() //이부분
);

//결론
function a3(cb) {
    setTimeout(() => {
        console.log("A3");
        cb();
    }, 1000);
}

function b3() {
    console.log("B3");
}
a3(b3);
/////////////////////////////

function aaa() {
    setTimeout(() => {
        console.log("aaa");
    }, 1000);
}
function bbb() {
    setTimeout(() => {
        console.log("bbb");
    }, 1000);
}
function ccc() {
    setTimeout(() => {
        console.log("ccc");
    }, 1000);
}
function ddd() {
    setTimeout(() => {
        console.log("ddd");
    }, 1000);
}
// aaa(); bbb(); ccc(); ddd(); 순실행하려면
aaa(
    (function () {
        bbb();
    })()
);

////////////////////////////
//promise

//기존 callback():특정한위치에서실행위치
function testA() {
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("testA");
            resolve("하이");
        }, 1000);
    });
}

function testB() {
    console.log("testB");
}

async function aa1() {
    await testA(); //testA함수실행될떄 promise객체반환. 생성자함수로 만들어진 인스턴스 return키워드반환.
    //즉 반환된 내용을 promise
    //promise 라는 약속의 객체가 반환이 되면 await 키워드를붙일수있습니다.
    //resolve라는 매개변수가 실행될떄가자 기다릴수잇습니다
    //resolve가 호출되면 넘어간다.
    const res = await testA(); //resolve()에 인자로 값을넣으면 반환.
    console.log(res);
    testB();
}

aa1();
