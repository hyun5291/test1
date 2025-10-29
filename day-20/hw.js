function insertCoin(amount) {
    return new Promise((resolve, reject) => {
        if (!amount) {
            reject("돈을주셔요");
            return;
        }
        console.log(`자판기가 동전${amount}을 받고`);
        resolve();
    });
}
function selectDrink(drinkName) {
    return new Promise((resolve) => {
        console.log(`음료${drinkName}를 준비해서`);
        resolve(drinkName);
    });
}
function getDrink(drinkName) {
    return new Promise((resolve) => {
        console.log(`유저에게 ${drinkName}전달`);
        resolve();
    });
}
function test(howmuch, drink) {
    insertCoin(howmuch)
        .then(() => selectDrink(drink))
        .then(() => getDrink(drink))
        .catch((err) => console.error("에러 발생:", err));
}
test(200, "레몬드랍");
async function testAsync(howmuch, drink) {
    await insertCoin(howmuch);
    await selectDrink(drink);
    await getDrink(drink);
}
// testAsync(300, "데킬라");
