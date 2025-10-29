// 초기 todosList 설정 (로컬스토리지 없을 경우 샘플 데이터 삽입)
const todosList = JSON.parse(localStorage.getItem("todosList")) ?? ["샘플", "샘플", "샘플", "샘플", "샘플"];

// 주요 요소 참조
const insText = document.querySelector(".input-box__input");
const insBtn = document.querySelector(".input-box__btn");
const list = document.querySelector(".list");
const footerP = document.querySelector("footer p");

// 할 일 추가 버튼 클릭 이벤트
insBtn.addEventListener("click", () => {
    const newText = insText.value.trim();
    if (!newText) return;

    todosList.push(newText);
    localStorage.setItem("todosList", JSON.stringify(todosList));
    insText.value = "";
    renderList();
});

// 목록 렌더링 함수
function renderList() {
    list.innerHTML = "";
    todosList.forEach((todo, i) => addItem(`${todo} #${i + 1}`));
    updateFooter(todosList.length);
}

// 아이템 HTML 생성
function addItem(text) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
        <input type="checkbox" class="item__checkbox">
        <p class="item__content">${text}</p>
        <button class="item__btn"><i data-lucide="x"></i></button>
    `;
    list.appendChild(li);
    lucide.createIcons();
}

// 삭제 이벤트
list.addEventListener("click", (e) => {
    const btn = e.target.closest(".item__btn");
    if (!btn) return;

    const index = [...list.children].indexOf(btn.closest(".item"));
    todosList.splice(index, 1);
    localStorage.setItem("todosList", JSON.stringify(todosList));
    renderList();
});

// 체크박스 이벤트
list.addEventListener("change", (e) => {
    if (!e.target.classList.contains("item__checkbox")) return;
    const content = e.target.closest(".item").querySelector(".item__content");
    content.style.textDecoration = e.target.checked ? "line-through" : "";
    content.style.color = e.target.checked ? "rgb(170,170,170)" : "";
});

// 푸터 업데이트
function updateFooter(num) {
    footerP.textContent = `Your remaining todos : ${num}`;
    resetThirdStyle();
}

// 3번째 아이템 스타일 초기화
function resetThirdStyle() {
    const third = list.querySelector(".item:nth-child(3) .item__content");
    if (!third) return;
    third.style.textDecoration = "none";
    third.style.color = "black";
}

// 페이지 로드 시 초기 렌더링
renderList();
