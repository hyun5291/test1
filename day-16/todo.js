"use strict";
//최초의 todosList 로컬스토리지에서 없으면 샘플삽입.
const todosList = JSON.parse(localStorage.getItem("todosList")) || ["샘플", "샘플", "샘플", "샘플", "샘플"];
console.log(todosList);

// console.log(todosList);
//텍스트박스 변수할당 및 할일추가버튼 이벤트등록
const insText = document.querySelector(".input-box__input");
const insBtn = document.querySelector(".input-box__btn");

const list = document.querySelector(".list");
const items = document.querySelectorAll(".item");

insBtn.addEventListener("click", () => {
    let newText = insText.value;
    // console.log(newText);
    // console.log(typeof newText);
    if (newText === "") {
        // console.log("yesy");
        return;
    }

    todosList.push(newText); //todosList 에 추가
    // console.log(todosList);
    localStorage.setItem("todosList", JSON.stringify(todosList));
    ref_List(todosList); //추가마다 리스트갱신 (인덱스보여주면 편하므로)
});

ref_List(todosList); //페이지 최초로딩시 할일목록 HTML작성 함수호출
//목록을 불러와 리스트 HTML작성함수
function ref_List(params) {
    //리스트 삭제 (인덱스재배정)
    const items = document.querySelectorAll(".item");
    items.forEach((item) => item.remove());
    //todosList 갯수만큼 HTML작성
    for (const [i, element] of params.entries()) {
        add(element + " #" + (i + 1));
        // console.log(i);
    }
    footerRemain(todosList.length);
}

//최초시작 제거ㅎ 푸터리메인 리셋

//할일추가 HTML 작성.
function add(inser_todo) {
    // li 생성
    const li = document.createElement("li");
    li.classList.add("item");

    // input 생성
    const input = document.createElement("input");
    input.type = "checkbox";
    input.classList.add("item__checkbox");

    // p 생성
    const p = document.createElement("p");
    p.classList.add("item__content");
    p.textContent = inser_todo;

    // button + icon 생성
    const button = document.createElement("button");
    button.classList.add("item__btn");

    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", "x");
    button.appendChild(icon);

    // 요소들 li 안에 추가
    li.appendChild(input);
    li.appendChild(p);
    li.appendChild(button);
    //드래그넣어보기
    li.draggable = true;

    // ul 안에 넣기
    list.appendChild(li);
    lucide.createIcons();

    insText.value = "";
}
//////////////////////////////////////////////////////////////////////////////////////////

//삭제이벤트추가

list.addEventListener("click", (event) => {
    const button = event.target.closest(".item__btn");
    if (!button) return; // 버튼이 아니면 종료

    const item = button.closest(".item");

    const items = Array.from(list.children);
    const index = items.indexOf(item);
    // console.log("클릭인덱스:", index);

    item.remove(); //HTML삭제
    todosList.splice(index, 1); // 배열삭제후 로컬에 다시저장
    localStorage.setItem("todosList", JSON.stringify(todosList));

    ref_List(todosList);
    // console.log(todosList);
});

//체크박스이벤트추가
list.addEventListener("change", (event) => {
    if (!event.target.classList.contains("item__checkbox")) return;

    const checkbox = event.target;

    const item = checkbox.closest(".item");
    const content = item.querySelector(".item__content");

    if (checkbox.checked) {
        content.style.textDecoration = "line-through";
        content.style.color = "rgb(170, 170, 170)";
    } else {
        content.style.textDecoration = "";
        content.style.color = "";
    }
});

//드래그 테스트
let draggingItem = null;
list.addEventListener("dragstart", (e) => {
    if (!e.target.classList.contains("item")) return;
    draggingItem = e.target;
    console.log(e.target);
    e.target.classList.add("dragging");
});

list.addEventListener("dragend", (e) => {
    if (!e.target.classList.contains("item")) return;
    draggingItem = null;

    //재배열된것 다시저장
    const newOrder = Array.from(list.querySelectorAll(".item__content")).map(
        (el) => el.textContent.replace(/\s*#\d+/, "") // " #번호" 제거 및 한칸공백제거
    );
    todosList.length = 0;
    console.log("랭=0?", todosList);
    todosList.push(...newOrder);
    console.log(todosList);
    localStorage.setItem("todosList", JSON.stringify(todosList));
    ref_List(todosList);
});

list.addEventListener("dragover", (e) => {
    e.preventDefault(); // 기본 드롭 방지
    // console.log(draggingItem);

    const afterElement = getDragAfterElement(list, e.clientY);
    if (afterElement == null) {
        list.appendChild(draggingItem);
        // console.log(e.target);
    } else {
        list.insertBefore(draggingItem, afterElement);
        // console.log(e.target);
    }

    thirdDel();
});
// 드롭 위치 계산 함수
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll(".item:not(.dragging)")];

    return draggableElements.reduce(
        (closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            // console.log(y);
            if (offset < 0 && offset > closest.offset) {
                // console.log(y);
                return { offset, element: child };
            } else {
                return closest;
            }
        },
        { offset: Number.NEGATIVE_INFINITY }
    ).element;
}
//////////////////////////////////////////////////////////////////////////////////////////
//푸터리메인 숫자변경
function footerRemain(num) {
    const firstP = document.querySelector("footer p"); // footer 안의 첫 번째 p 선택
    firstP.textContent = "Your remaining todos : " + num;
    thirdDel();
    console.log("footRemain--");
}
//////////////////////////////////////////////////////////////////////////////////////////
//기존css문서 수정필요없게 3번째 css제거
function thirdDel() {
    const items = document.getElementsByClassName("item");
    if (items.length < 3) return;

    const thirdItemContent = document.querySelector(".item:nth-child(3) .item__content");
    thirdItemContent.style.textDecoration = "none";
    thirdItemContent.style.color = "black";
}
///////////////////////////////////
