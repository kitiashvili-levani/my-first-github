// მოქმედებები

// კლიკი
// function showtxt(){
//     alert('hayyyy');
// }

// შეცვლა
// function catchs (){
//     console.log('change');
// }

//////////////////////////

// const title = document.getElementById('title');

// document.getElementById('btn').addEventListener('click', function(){
//     title.style.color = 'red';
//     title.style.fontSize = '30px';
// })


const inp1 = document.getElementById('inp1');
const inp2 = document.getElementById('inp2');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function(){

    inp1Value = Number(inp1.value);
    inp2Value = Number(inp2.value);

    if(inp1Value == "" || inp2Value == ""){
        result.textContent = 'please enter a number'
        return;
    }

    let sum = inp1Value + inp2Value;

    result.textContent = sum;

    if(sum > 10){
        result.textContent = 'U reach Level 10';
    }
})
