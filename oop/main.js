// OOP JS ში

const Person = function (firstName, birthYear){
    // properties
    this.firstName = firstName;
    this.birthYear = birthYear;

    // methods
    this.calcAge = function(){
        return 2026 - this.birthYear;
    }
}

const levani = new Person('levani', 2005);

// console.log(levani.calcAge());

///////////////////////

class Person2 {
    constructor(firstName, birthYear){
        this.firstName = firstName;
        this.birthYear = birthYear;
    }

    // methods
    calcAge(){
    return 2026 - this.birthYear;
  }
}

const gio = new Person2('gio',2003);
// console.log(gio.calcAge());


///////////////////////////////////////////////

class Cars{
    constructor(modelName, speedLimit){
        this.modelName = modelName;
        this.speedLimit = speedLimit;
    }

    speedChange(){
        return this.speedLimit + 10;
    }

    speedDown(){
        return this.speedLimit - 10;
    }
}

const bmw = new Cars('bmw', 160);
const ferrari = new Cars('ferrari', 230);

// console.log(bmw.speedChange());
// console.log(ferrari.speedDown());



/////////////////////////////////////

// მემკვიდრეობის გამოყენება

class Animal {
    constructor(name){
        this.name = name;
    }

    speak(){
        return `${this.name} გამოსცემს ხმას.`;
    }
}

class Dog extends Animal {
    constructor(name, jishi){
        super(name);
        this.jishi = jishi;
    }

    speak(){
        return `${this.jishi} ეს ჯიშია`;
    }
}

const cuga = new Dog('jeka', 'haski');
console.log(cuga.speak());



