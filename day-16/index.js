function a() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A");
            resolve();
        }, 1000);
    });
}

// async function test() {
//     await a();
//     console.log("b");
// }
// function test() {
//     const promise = a();
//     console.log("B");
// }
// test(); //B =>1초 =>A

function test() {
    const promise = a();

    promise.then(() => {
        console.log("B");
    });
    // console.log("B");

    //동일코드
    a().then(() => {
        console.log("B");
    });
}
// test();

function a11() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A11");
            resolve();
        }, 1000);
    });
}
function b11() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("B11");
            resolve();
        }, 1000);
    });
}
function c11() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("C11");
            resolve();
        }, 1000);
    });
}
function d11() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("D11");
            resolve();
        }, 1000);
    });
}

function test2() {
    a11().then(() => {
        b11().then(() => {
            c11().then(() => {
                d11().then(() => {
                    console.log("done");
                });
            });
        });
    });
}

// test2();
function test33() {
    a11()
        .then(() => b11())
        .then(() => c11())
        .then(() => d11())
        .then(() => console.log("Done"));
}
//test33();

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
test44(1);

////////////////////////////////////////////////////////////////////////////////////////////////////

//브라우저 랜더링 과정
//웹 브라우저에서 웹페이지를만들때, html css 자바스크립트 같은 파일들을 읽어서 화면에 보여주잖아여
//이과정에서 중요한게 바로 파싱입니다.

//1.파싱
//파싱은 말 그 대로 읽고 해석하는 과정이에요
//우리가 vs code에서 html css js 작성하면 브라우저는 그 코드를 파싱하면서 어떤 내용인지 이해를 하고
//이를 화면에 표시하기위한 구조로 바뀐다.

//html css js 파일들이 코드로 작성되면 브라우저는 먼저 그 코드를 읽고 (파싱)나서
//그코드가 어떤 의미인지를 해석해서 어떻게 화면에 표시할지 계획을 세웁니다.
// 예를 들어 h1 제목 이라는 html코드가 있으면 브라우저는 이건 제목이구나 라고 이해하고 화면에 제목을 크게 표시.
//브라우저는 이 해석한 정보를 트리 구조로 만듬. 트리 구조란 나무처럼 여러가지 정보가 게층적으로 연결된구조를말함.
//이렇게 만들어진 트리 구조를 바탕으로 실제 호면에 내용을 표시하게 됩니다.

//간단히 예시로 비유하자면
//코드 = 책
//브라우저 = 그 책을 읽고 내용을 이해하려는 사람.
//파싱 = 책을 읽고 중요한 내용만 뽑아 이해하는 과정
//트리구조= 책의 내용을 이해하고 중요한 부분을 체계적으로 정리하는방법

//2.랜더링(Rendering)
//랜더링은 html css js 로 작성된 문서를 파싱하여 브라우저에 시각적으로 출력하는것을말함.
//브라우저는 html css js img font 등 랜더링에 필요한 리소스를 요청하고 서버로부터 응답받음.

//우리가 웹사이트를 볼때 브라우저가 화면에 웹 페이지를 그리는 과정을 랜더링이라고 합니다.
//여기서 말하는 랜더링은 웹페이지를 보여주는 그리기 과정입니다.

//서버에서 파일을 받아온다
//브라우저가 html css js같은 웹페이지를 구성하는 파일들을 서버에서 받아옴.
//서버는 웹페이지를 만들기 위해 필요한 모든 파일을 보내주는 역할
//브라우저는 파일을 읽는다. (parsing)
//브라우저는 이파일을 읽어서 화면에 어떻게 보여줄지 이해.

//파싱후
// 1. html -> dom (Document Object Model)
//html 파일으 읽은 브라우저는 dom이라는 자료구조를 만듭니다. 이건 웹페이지의 구조를
//나타내는 트리형태의 정보
//예를들ㅇ ㅓ div h1 p 같은 html 태그들이 트리구조로 연결됩니다.

//2.css -> cssom(css Object Model)
//css는 페이지의 스타일을정의. 브라우저는 css를 읽고 cssom을 만들어 페이지의스타일적용계산

//3. dom+cssom -랜더트리
//브라우저는 dom과cssom을합쳐 랜더트리를 만든다.

//4.JS
//JS는 동적기능을추가하는코드
//이코드는 자바스크립트엔진에서 처리
//js도 파싱을거쳐 추상구문 트리라는 자료구조로 변환되어실행(AST)
//JSㄴ느 페이지의 동작을제어하는역할을합니다.

//단계별비유
//1.서버에서파일받아오는거너마치음앇cd를삿다고생각하는거에요ㅗ 이제그걸삿으니까들어야함.
//2.html을파싱하는건 그cd의곡리스트를보는것과비슷.어떤곡들이있는지구조파악

//요소 선택
// document.getElementById(id); //id요소로 선택
// document.getElementsByClassName(className); //클래스명으로선택
// document.getElementsByTagName(tag);
// document.querySelector(css); //css선택자로 첫번째요소선택
// document.querySelectorAll(css); //css선택자로 모든요소선택
// //클래스조작
// Element.textContent; //텍스트 설정/읽기 (공백포함)

// //이벤트 처리
// Element.addEventListener(event, fn); //이벤트핸들링등록
// Element.removeEventListener(event, fn); //이벤트핸들링 삭제
const asdf = document.querySelector("#asdf");
console.log("asdf", asdf);
//document.getElementById(id);
// alert("d");
// console.log(document.ElementById("insBtn"));
// insBtn.addEventListener("click", () => {
//     console.log("btn클릭");
// });
