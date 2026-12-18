// let age = 18

// if(age >= 17){
//     console.log('მართვის მოწმობა აიღე');
// } else{
//     console.log('ვერ აიღებ');
// }



// switch

// let text = 'hello';

// switch(text){
//     case "hello":
//         console.log('hay');
//         break;
//     case "bye":
//         console.log('googdbye');
//         break;
//     default:
//         console.log('nothing');    

// }


// saklaso JS

// const age = 20
// let price;
// if( age < 12){
//     price = 5;
// } else if(age <=18){
//     price = 7;
// }
// else{
//     price = 10;
// }

// console.log('ბილეთის ფასია',price)


// davaleba JS

// let timeOfDay = "morning"

// switch(timeOfDay){
//     case "morning":
//         console.log('დილა მშვიდობის!');
//         break;
//     case"afternoon":
//         console.log('დღე მშვიდობის!');
//         break;
//     case 'evening':
//         console.log('საღამო მშვიდობის!') ;
//         break;
//     case 'night':
//         console.log('ტკბილი ძილი!');
//         break;
//     default:
//         console.log('ჯერ გეძინოს კიდე!');
// }

// let age = 55
// let price = 10

// if(age <= 18){
//     console.log('შენი ტრანპორტირების საფასურია',price / 2)
// }


// // ელემენტის შექმნა დომიდან
// const title = document.createElement('h1');

// // კონტენტის დამატება 
// title.textContent = "hello my name is DOM";

// // ატრიბუტის მინიჭება
// title.setAttribute('class','color-blue');

// // მშობელზე მიბმა
// document.body.append(title);

// ლუპის მეშვეობით ელემენტის შექმნა 
// const card = document.createElement('div');

// for(let i = 1 ; i < 4; i++ ){
//     let list = document.createElement('h2');
//     list.textContent = "Hello i'm Levani";
//     card.append(list);

// }

// document.body.append(card);

// const cars = ['bmw', 'Mercedes','audi'];
// const div = document.createElement('div');

// იგივე უბრალოდ For In მეშვეობით
// for(car in cars){
//     let card = document.createElement('div');
//     card.setAttribute('class','card');
//     card.textContent = cars[car];
//     div.append(card);
// }

// document.body.append(div);


const container = document.querySelector('.container');
const row = document.createElement('div');
const sport = ['football','baseball','paddel'];

row.setAttribute('class','row');

for(i = 0; i < 3; i++){
    let card = document.createElement('div');
    let cardTitle = document.createElement('h3');
    let cardP = document.createElement ('p');

    cardTitle.textContent = sport[i];
    cardP.textContent = "I'm text content";

    card.setAttribute('class','card')

    row.append(card);
    card.append(cardTitle);
    card.append(cardP);
}

container.append(row);