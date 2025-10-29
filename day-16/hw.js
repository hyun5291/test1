function a(callback) {
    setTimeout(() => {
        console.log("A");
        callback();
    }, 1000);
}

function b(callback) {
    setTimeout(() => {
        console.log("B");
        callback();
    }, 1000);
}

function c(callback) {
    setTimeout(() => {
        console.log("C");
        callback();
    }, 1000);
}

a(function () {
    b(function () {
        c(function () {
            console.log("완료");
        });
    });
});

function a() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A");
            resolve();
        }, 1000);
    });
}

function b() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("B");
            resolve();
        }, 1000);
    });
}

function c() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("C");
            resolve();
        }, 1000);
    });
}

function d() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("D");
            resolve();
        }, 1000);
    });
}

function test() {
    a()
        .then(() => b())
        .then(() => c())
        .then(() => d())
        .then(() => console.log("완료!"));
}
test();

function step(name, fail = false) {
    return new Promise((resolve, reject) => {
        if (fail) {
            reject("에러");
            return;
        }
        setTimeout(() => {
            console.log(name);
            resolve();
        }, 1000);
    });
}
async function step_test(name) {
    try {
        const res = await step(name);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("Done");
    }
}
step_test("박상현");

function abc(num) {
    return new Promise((resolve, reject) => {
        if (num > 5) {
            reject(`크다 리턴`);
            return;
        }
        setTimeout(() => {
            console.log("abc");
            resolve("ok");
        }, 1000);
    });
}

async function test44(num) {
    try {
        //
        const res = await abc(num);
        console.log("res>", res);
    } catch (error) {
        //
        console.log("error>", error);
    } finally {
        //
        console.log("Finally~~");
    }
}
