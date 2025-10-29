const user = {
    aaa: "AAA",
    bbb: "BBB",
    ccc: [1, 2, 3],
};
//로컬스토리지 저장
localStorage.setItem("userName", "psh");

localStorage.setItem("user", JSON.stringify(user));

//로컬스토리지에서 꺼내기

const username = localStorage.getItem("userName");
console.log(username);

//로컬스토리지삭제
localStorage.removeItem("userName");

//전부 다 지우기 => 로구아웃 시에 많이 활용
//localStorage.clear();

//JSON.stringify로 저장된것 꺼내서 객체로만들기
const data = JSON.parse(localStorage.getItem("user"));
console.log(data);
//
user = {
    aaa: "AAA",
    bbb: "BBB",
    ccc: [1, 2, 3],
};
