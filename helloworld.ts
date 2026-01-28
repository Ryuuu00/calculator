interface Person {
    name: string;
    age: number;
}

class User implements Person {
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

const user = new User("Marco", 21);
console.log("I am " + user.name + " and I am " + user.age + " years old.");