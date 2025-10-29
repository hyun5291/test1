const kim = {
    firstName: "아무개",
    lastName: "김",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};
const lee = {
    firstName: "아무개",
    lastName: "이",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};
const park = {
    firstName: "아무개",
    lastName: "박",
    getFullName: function () {
        return `${this.firstName} | ${this.lastName}`;
    },
};

console.log(kim.getFullName());

function User(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;

    this.getFullName = function () {
        return `${this.firstName} | ${this.lastName}`;
    };
}

const userKim = new User("박", "아무개");
const userLee = new User("이", "아무개");
const userPark = new User("박", "아무개");

console.log(userKim.getFullName());
console.log(userKim);
