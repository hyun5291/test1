const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

let count = 0;
let bool = new Boolean();
let day = new String();
let stopcount = 0;
day = prompt("요일을 입력하세요.", "");

while (count < days.length) {
    if (day === days[count]) {
        bool = true;
    }
    count++;
}

if (bool === true) {
    switch (day) {
        case "Monday":
            console.log("한 주의 시작이에요!");
            break;
        case "Friday":
            console.log("불금입니다");
            break;
        case "Saturday":
            console.log("주말이에요");
            break;
        case "Sunday":
            console.log("푹 쉬세요!");
            break;
        default:
            console.log("평일입니다.");
            break;
    }
} else {
    count = 0;
    while (count < days.length) {
        console.log(days[count]);
        count++;
    }
    console.log("중 하나를 입력하세요.");
}
