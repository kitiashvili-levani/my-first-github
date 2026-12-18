// ლუპები და მასივები

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for( let i = 0; i < 10; i++){
//     if(i % 2 != 0) continue
//     console.log(numbers[i]);
// }

// ფუნქციები

// function declaration
//  function add(a, b){
//     return a + b;
//  }

//  function expressions 
// let add2 = function(a,b){
//     return a + b;
// }

// arrow function

// let add3 = (a, b) => a + b;

// class work 3
// let all = (a,b) => (a + b) / 2;

// console.log(all(3,5));

// let age = (brth) => 2026 - brth;

// console.log(age(2005));


// დავალება JS

// marivebi
// let num = (a,b) => ( a > b ? a : b);
// console.log(num(1,10));

// let num2 = a => a * a;
// console.log(num2(3));

// let fullName = (saxeli,gvari) => saxeli + gvari ;
// console.log(fullName('saxeli','gavri'));

// sashualoebi

// const countPositive = (arr) => {
//   let count = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//       count++;
//     }
//   }

//   return count;
// };

// console.log(countPositive([5, -1, 6, 0, -7, 4,99]));

// const findMax = (arr) => {
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }

//   return max;
// };

// console.log(findMax([1,3,4,5,2,11]));


// const average = (arr) => {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     sum = sum + arr[i];
//   }

//   return sum / arr.length;
// };


// console.log(average([2,4,4,2]));


// მონაცემების მიღება 
// const countries = document.getElementById('countries');

// const request = new XMLHttpRequest();

// request.open('GET', 'https://jsonplaceholder.typicode.com/users/9');
// request.send();

// request.addEventListener ('load', function(){
//   const data = JSON.parse(request.responseText);
//   console.log(data);

//   const html = `<h4>${data.name}</h4>
//              <ul>
//                 <li>${data.phone}</li>
//                 <li>${data.website}</li>
//                 <li>${data.email}</li>
//             </ul>
//             <div>${data.company['name']}</div>`;
//   countries.innerHTML = html;
// })



// ამინდის პროგნოზი საკლასო

// const cityInput = document.getElementById('city');
// const searchBtn = document.getElementById('search');
// const weatherDiv = document.getElementById('weather');

// searchBtn.addEventListener('click', function(){
//     let city = cityInput.value;
//     let apiKey = 'eb368752b628140c38aca7baa8125dc5';

//     const request = new XMLHttpRequest();
//     request.open('GET' , `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
//     request.send();

//     request.addEventListener ('load', function(){
//       const data = JSON.parse(request.responseText);
//       console.log(data);
      
//       const html = `<h4>${data.name}</h4>
//                     <p>Temprature ${data.main.temp} C`

//       weatherDiv.innerHTML = html;
//     });
// });


// დავალება 7

// ინფორმაციის ამოღება 

// const request = new XMLHttpRequest ();
// request.open('GET', 'https://randomuser.me/api/');
// request.send();

// request.addEventListener('load', function(){
//   const data = JSON.parse(this.responseText);
//   console.log(data.results[0]);
// })


// const request2 = fetch('https://randomuser.me/api/')
// .then( function(response) {
//   return response.json();
// })
// .then(function(data){
//   console.log(data.results[0]);
// });

// arrow პრინციპით
// const request3 = fetch('https://randomuser.me/api/')
// .then(response => response.json())
// .then(data => console.log(data.results[0]));


//fetch მეთოდი 

// async function fetchCountryData (countryCode){

//   try{
//     const request3 = await fetch('https://countries.dev/alpha/' + countryCode)
//      .then(response => response.json())
//      .then(data => {
//      renderCountry(data);
//   });
//   } catch(error){
//     console.log(error);
//   }
// }

// function renderCountry(data){
//   const container = document.getElementById('container');
//   const country = `
//    <div>
//         <img src="${data.flags.png}">
//         <h2>${data.name}</h2>
//         <h5>${data.capital}</h5>
//         <ul>
//               <li>Population: ${data.population}</li>
//               <li>PopulationDensity: ${data.populationDensity}</li>
//         </ul>
//   </div>
//   `;
//   container.innerHTML += country;
//   console.log(data);
// };

// fetchCountryData ('usa');
// fetchCountryData ('ge');

// პროგნოზის გამოტანა და iupnut ჩასმა 
const city = document.getElementById('city');
const guess = document.getElementById('guess');
const getWeather = document.getElementById('getweather');
const results = document.getElementById('results');

getWeather.addEventListener('click', getWeatherInfo);

async function getWeatherInfo() {
  let cityName = city.value;

 try{
  await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.7151&longitude=44.8271&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FTbilisi")
  .then(res => res.json())
  .then(data =>{
    renderWeather(data);
  })
 } catch(error){
  console.log(error);
 } 
}

function renderWeather(data){
  const weatherInfo = `
   <h4>${data.elevation}</h4>
   <p>°C ${data.latitude}</p>
  `;
  results.innerHTML = weatherInfo ;
}

getWeatherInfo();