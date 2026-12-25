let game = document.getElementById('game');
let message = document.getElementById('message');
let items = ['⭐','⭐','⭐','⭐','⭐','💣'];
let score = 0;
let finished = false;

function startGame(){
    // resets
    game.innerHTML = '';
    score = 0;
    finished = false;
    message.textContent = '';
    
// შემთხვევითი განლაგება
    items.sort(() => Math.random() - 0.5);

    items.forEach(function(item){
        let box = document.createElement('button');
        box.textContent = '?';
        box.className = 'box';

        box.onclick = function(){
            if(finished || box.textContent !== '?'){
                return;
            }
            box.textContent = item;

            if(item === '💣'){
                message.textContent = 'წააგე!';
                finished = true;
            } else {
                score++;
                if(score === 5){
                    message.textContent = 'მოიგე!';
                    finished = true;
                }
            }
        }

        game.appendChild(box);
    })
}

startGame();