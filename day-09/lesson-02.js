let obj = {};
obj.x = 10;
console.log("obj", obj);

let prop = Object.create(obj);
prop.y = 20;
console.log("prop", prop);

console.log(prop.x === obj.x);

let circle = { r: 10 };
let prop1 = Object.create(circle);
prop1.r = 20;
console.log(prop1);
console.log(circle.r);

let psh = {
    x: 1,
    y: {
        y_x: 123,
    },
};

console.log(psh.y.y_x);

console.log(psh);
