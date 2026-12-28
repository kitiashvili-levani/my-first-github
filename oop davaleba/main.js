// ზოგადი პირი
class Person {
    constructor(name, lsname, age){
        this.name = name;
        this.lsname = lsname;
        this.age = age;
    }

    getFullName(){
        return `${this.name} ${this.lsname}`;
    }

    getInfo(){
        return `${this.getFullName()}, ასაკი: ${this.age}`;
    }
}

// თანამშრომლები
class Employee extends Person {
    constructor(name, lsname, age, position, salary){
        super(name, lsname, age);
        this.position = position;
        this.salary = salary;
    }

    getSalaryInfo(){
        return `ხელფასი: ${this.salary} ₾`;
    }

    getInfo(){
        return `${super.getInfo()}, პოზიცია: ${this.position}, 
        ${this.getSalaryInfo()}`;
    }
}

// მენეჯერი
class Manager extends Employee {
    #team = []; //ინკაფსულაცია

    addEmployee(employee) {
        if(!(employee instanceof Employee)) {
            throw new TypeError ('გუნდში მხოლოდ თანამშრომლების დამატება შეიძლება');
        }

        if(employee !== this && !this.#team.includes(employee)) {
            this.#team.push(employee);
        }
    }

    removeEmployee(employee){
        this.#team = this.#team.filter((e) => e !== employee);
    }

    getTeamSize(){
        return this.#team.length;
    }

    getTeamNames(){
        return this.#team.map((e) => e.getFullName());
    }

    getSalaryInfo(){
        return `${super.getSalaryInfo()}, გუნდის ზომა: ${this.getTeamSize()}`;
    }
}

function printPersonInfo(person){
    console.log(`[${person.constructor.name}] ${person.getInfo()}`);
}

const person = new Person('ლევანი','ბერიძე', 22);
const employee = new Employee('ლევან', 'ქიტიაშვილი', 29, 'დეველოპერი', 4000);
const manager = new Manager('გიორგი', 'არჩვაძე', 21, "გუნდის ლიდერი",8000);

manager.addEmployee(employee);

[person, employee, manager].forEach(printPersonInfo);

console.log('სრული სახელი:', employee.getFullName());
console.log(manager.getSalaryInfo());
console.log('გუნდი:', manager.getTeamNames().join(','));
console.log('manager instranceof Person:', manager instanceof Person);

manager.removeEmployee(employee);
console.log('წაშლის შემდეგ:', manager.getSalaryInfo());