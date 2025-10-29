const inputField = document.querySelector(".input-box__input"); // .input-box__input 클래스 DOM요소 변수초기화
const createBtn = document.querySelector(".input-box__btn"); // .input-box__btn 클래스 DOM요소 변수초기화

const listContainer = document.querySelector(".list"); // .list 클래스 DOM요소 변수초기화
const todos = JSON.parse(localStorage.getItem("todos")) || []; //todos 에 로컬저장소의 todos 를 파싱하여 대입하거나 없으면 빈배열을 대입.

const footer = document.querySelector("footer"); // footer DOM요소 변수초기화
const todosLength = document.createElement("p"); // p태그 생성 todosLength 에 할당
const description = document.createElement("p"); // p태그 생성 description 에 할당

createBtn.addEventListener("click", () => {
    //createBtn 요소에 클릭 이벤트 함수 추가
    const inputValue = inputField.value.trim(); // inputValue 변수에 inputField 의 값 공백제거후 대입

    if (!inputValue) {
        alert("할 일을 입력하세요.");
        return; //inputValue 의 값이 존재하지않으면 확인메세지 후 함수종료
    }

    if (todos.some((todo) => todo.content === inputValue)) {
        alert("이미 등록된 TASK 입니다.");
        return; //todos 의 배열을 돌면서 todos.content 에 inputValue와 일치하는게 있다면 확인메세지 후 함수 종료.
    }
    todos.push({ completed: false, content: inputValue }); // todos 배열에 key 가 completed , content에 각각 값 false, inputValue를 대입
    localStorage.setItem("todos", JSON.stringify(todos)); // 로컬저장소에 todos 라는 이름으로 todos 를 json 스트링으로 저장

    inputField.value = ""; // 내용 공백으로 초기화

    alert("할 일이 추가되었습니다."); //확인
    renderTodos(); //목록 갱신
});

function renderTodos() {
    //목록갱신함수
    listContainer.innerHTML = ""; // .list 초기화
    footer.innerHTML = ""; // 푸터 초기화

    if (todos.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "등록된 TO DO TASK가 없습니다.";
        emptyMessage.classList.add("list__empty");

        listContainer.appendChild(emptyMessage);

        renderFooter(todos);

        return; // p 태그를 생성후 임의의 메세지 삽입후 listContainer 에 삽입. 클래스명은 list__empty로, renderFooter실행후 함수종료
    }

    // 3. 할 일 목록이 있는 경우
    todos.forEach((todo, index) => {
        const listItem = document.createElement("li");
        listItem.classList.add("item"); //dom생성 클래스명 정의

        const checkbox = document.createElement("input");
        checkbox.classList.add("item__checkbox"); //dom생성 클래스명 정의
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed; //checkbox 체크유무를 todo.completed 값에 따라 결정

        const todoText = document.createElement("p");
        todoText.classList.add("item__content"); //dom생성 클래스명 정의
        todoText.textContent = todo.content; // p태그에 todo.content 삽입

        if (todo.completed) {
            todoText.classList.add("completed"); // 체크유무에 따른 클래스명 정의
        }

        checkbox.addEventListener("change", () => {
            //체크박스 에 change 이벤트 함수 추가
            todo.completed = checkbox.checked; //todo.completed 에 checkbox 체크 유무에 따른 값 대입
            localStorage.setItem("todos", JSON.stringify(todos)); // 이벤트 실행되면 로컬에 다시 json 스트링값 todos 덮어씌워 저장

            renderTodos(); //목록갱신함수 재호출
            // renderFooter(todos);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("item__btn"); //dom생성 클래스명 정의

        deleteBtn.innerHTML = '<i data-lucide="x"></i>'; //deleteBtn 에 해당스트링 삽입

        deleteBtn.addEventListener("click", () => {
            // deleteBtn에 클릭이벤트 함수 추가
            todos.splice(index, 1); //todos 배열 index가 index인 요소 제거.
            localStorage.setItem("todos", JSON.stringify(todos)); // 로컬에 다시저장

            renderTodos(); // 목록갱신함수 재호출
        });

        listItem.append(checkbox, todoText, deleteBtn); //listItem요소에 해당 dom삽입
        listContainer.appendChild(listItem); // listContainer의 자식요소로 listItem 삽입
    });

    renderFooter(todos); //랜더푸터함수 호출
    lucide.createIcons(); //루시드 아이콘생성
}

function renderFooter(todos) {
    const notCompletedTodos = todos.filter((todo) => todo.completed === false);
    //todos 배열중 todo.completed 가 false 인값만 notCompletedTodos 배열에 다시 저장.

    todosLength.textContent = `Your remaining todos : ${notCompletedTodos.length}`;
    description.textContent = "'Doing what you love is the cornerstone of having abundance in your life.' - Wayne Dyer";
    //각 각 p태그에 해당 문자열 삽입.

    return footer.append(todosLength, description); //푸터에 p태그 2개 삽입후 함수종료
}

renderTodos(); //최초 페이지로딩시 목록갱신 함수 호출

let nums = [1, 2, 3, 4, 5];
const res = nums.reduce((x, y, a, b) => {
    console.log("x:", x, "y:", y, "a:", a, "b:", b);
    // console.log(res);
    return x + y;
}, 0);
console.log("res", res);
