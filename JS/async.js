function a() {
    console.log("A");
}

function b() {
    console.log("B");
}

// 코드를 작성한 순서대로 동작하는 것을 "동기"라고 합니다.
a(); // A
b(); // B

function a1() {
    setTimeout(() => {
        console.log("A1");
    }, 1000);
}

function b1() {
    console.log("B1");
}

// 예) A라는 값이 출력된 후에 B라는 값이 출력될 수 있도록 보장하려면 어떻게 해야할까?

function a2(callback) {
    setTimeout(() => {
        console.log("A2");
        callback();
    }, 1000);
}

function b2() {
    console.log("B2");
}

a2(b2);

function a3(callback) {
    setTimeout(() => {
        console.log("A3");
        callback();
    }, 1000);
}

function b3() {
    setTimeout(() => {
        console.log("B3");
        callback();
    }, 1000);
}

function c3() {
    setTimeout(() => {
        console.log("C3");
        callback();
    }, 1000);
}

function d3() {
    setTimeout(() => {
        console.log("D3");
        callback();
    }, 1000);
}

a3(function () {
    b3();
    b3(function () {
        console.log("완료!");
    });
});

// 콜백 지옥
// 기본적인 실행을 보장하고, 그 다음에 처리해야하는 내용이 많아지면
// 해당 코드가 점점 깊어지겠죠? 관리하기가 굉장히 불편해질 있습니다.
// 콜백이라는 것이 기본적인 실행의 다음 순서를 보장해준다는 장점이 있지만
// 사용 패턴이 불편합니다.

// 이것을 보완하기 위해 Promise 객체를 사용합니다.
a3(function () {
    // b3();
    b3(function () {
        c3(function () {
            d3(function () {
                console.log("완료!");
            });
        });
    });
});

function a() {
    // promise: 약속의 객체
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("A");
            resolve("안녕하세요!"); // 기존의 callback(): 특정한 위치에서 실행 위치를 보장합니다.
        }, 1000);
    });
}

function b() {
    console.log("B");
}

async function test() {
    // a라는 함수가 실행될 때, promise 객체가 반환됩니다. (생성자 함수로 만들어진 인스턴스가 return 키워드로 반환) 즉, 반환된 내용을 Promise라는 약속의 객체
    // Promise라는 약속의 객체가 반환이 되면 await 키워드를 붙일 수 있습니다. resolve라는 매개변수가 실행될 때까지 기다릴 수 있습니다.
    // resolve가 호출되면 넘어간다.
    await a();

    const res = await a();
    console.log(res); // 안녕하세요! => resolve()에 인자로 값을 넣으면 반환이 된다. 그 값은 res에 할당됩니다.

    b();
}

test();

function a1() {
    // promise: 약속의 객체
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("A1");
            resolve("안녕하세요! - 01"); // 기존의 callback(): 특정한 위치에서 실행 위치를 보장합니다.
        }, 1000);
    });
}

function b1() {
    // promise: 약속의 객체
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("B1");
            resolve("안녕하세요! - 02"); // 기존의 callback(): 특정한 위치에서 실행 위치를 보장합니다.
        }, 1000);
    });
}

function c1() {
    // promise: 약속의 객체
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("C1");
            resolve("안녕하세요! - 03"); // 기존의 callback(): 특정한 위치에서 실행 위치를 보장합니다.
        }, 1000);
    });
}

function d1() {
    // promise: 약속의 객체
    return new Promise(function (resolve) {
        setTimeout(() => {
            console.log("D1");
            resolve("안녕하세요! - 04"); // 기존의 callback(): 특정한 위치에서 실행 위치를 보장합니다.
        }, 1000);
    });
}

async function test2() {
    await a1();
    await b1();
    await c1();
    await d1();

    const h1 = await a1();
    const h2 = await b1();
    const h3 = await c1();
    const h4 = await d1();

    console.log("완료");

    console.log("h1: ", h1);
    console.log("h2: ", h2);
    console.log("h3: ", h3);
    console.log("h4: ", h4);
}
test2(); // 실행

// 회원가입
const signUp = async (id, password, serviceAgreed, privacyAgreed) => {
    // 필수 값 체크
    if (!id || !password || !serviceAgreed || !privacyAgreed) {
        return;
    }

    const res = await signUpApi(id, password, serviceAgreed, privacyAgreed); // => 회원가입 완료 후 완료되었음 서버에서 반환 값을 받음 함수

    if (res && res.statsCode === 201) {
        // 회원가입 완료되었음을 의미
        moveToLoginPage();
    }
};

function a() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A");
            resolve();
        }, 1000);
    });
}

async function test() {
    await a();
    console.log("B");
}
test();

function test() {
    const promise = a();

    promise.then(() => {
        console.log("B");
    });

    // 동일 코드
    a().then(() => {
        console.log("B");
    });
}
test(); // B => 1초 뒤에 => A

function a1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A1");
            resolve();
        }, 1000);
    });
}

function b1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("B1");
            resolve();
        }, 1000);
    });
}

function c1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("C1");
            resolve();
        }, 1000);
    });
}

function d1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("D1");
            resolve();
        }, 1000);
    });
}

function test2() {
    a1().then(() => {
        b1().then(() => {
            c1().then(() => {
                d1().then(() => {
                    console.log("Done!");
                });
            });
        });
    });
}
test2();

function test3() {
    a()
        .then(() => {
            return b1();
        })
        .then(() => {
            return c1();
        })
        .then(() => {
            return d1();
        })
        .then(() => {
            console.log("Done!");
        });
}
test3();

function test4() {
    a1()
        .then(() => b1())
        .then(() => c1())
        .then(() => d1())
        .then(() => {
            console.log("Done!");
        });
}
test4();

function a(number) {
    return new Promise((resolve, reject) => {
        if (number > 5) {
            reject(`입력받은 number: ${number} -> number의 값이 5보다 큽니다.`); // 거부
            return; // 함수를 종료 시키기 위해
        }
        setTimeout(() => {
            console.log("A");
            resolve("성공!"); // 이행
        }, 1000);
    });
}

function test5() {
    a(1000)
        .then((res) => {
            console.log("res: ", res);
            console.log("resolve 동작!");
        })
        .catch((error) => {
            console.log("error: ", error);
            console.log("reject 동작!");
        })
        .finally(() => {
            console.log("Done!");
        });
}
test5();

async function test6() {
    try {
        await a(100);
        console.log("resolve 동작!");
    } catch (error) {
        console.log("error: ", error);
        console.log("reject 동작!");
    } finally {
        console.log("Done!"); // resolve, reject 상관없이 무조건 실행
    }
}
test6();
