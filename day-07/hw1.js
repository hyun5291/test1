let score_a = 83;
let score_b = 55;
let score;
let grade; //학점
score = prompt("점수를 입력하세요.", "");
if (score >= 90) {
    grade = "A학점";
} else if (score >= 80) {
    grade = "B학점";
} else if (score >= 70) {
    grade = "C학점";
} else if (score >= 60) {
    grade = "D학점";
} else if (score < 60) {
    grade = "F학점";
}
console.log(`score=${score} :`, grade);
