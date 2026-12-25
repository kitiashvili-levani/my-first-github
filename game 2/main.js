let game = document.getElementById('game');
let scoreText = document.getElementById('score');
let movesText = document.getElementById('moves');
let message = document.getElementById('message');

let items = ['⭐','⭐','😊','😊','🙌','🙌','😎','😎','🎶','🎶','💪','💪','⛷️','⛷️','🤺','🤺'];
let score = 0;
let moves = 0;
let first = null;
let locked = false;
let timer;

function startGame(){
    // განულება
    clearTimeout(timer);
    game.innerHTML = '';
    score = 0;
    moves = 0;
    first = null;
    locked = false;
    scoreText.textContent = score;
    movesText.textContent = moves;
    message.textContent = '';

    // შემთხვევითი განლაგება
    items.sort(() => Math.random() - 0.5);

    items.forEach(function(item){
        let box = document.createElement('button');
        box.textContent = '?';
        box.className = 'card';

        box.onclick = function(){
            if(locked || box.textContent !== '?'){
                return;
            }

            box.textContent = item;
            box.classList.add('open');

            if(first === null){
                first = box;
                return;
            }

            moves++;
            movesText.textContent = moves;

            if(first.textContent === item){
                score++;
                scoreText.textContent = score;
                first = null;
                if(score === 8){
                    message.textContent = 'გილოცავ შენი პრიზი 🏆';
                }
            } else {
                locked = true;
                timer = setTimeout(function(){
                    first.textContent = '?';
                    box.textContent = '?';
                    first.classList.remove('open');
                    box.classList.remove('open');
                    first = null;
                    locked = false;
                }, 1000);
            }
        };

        game.appendChild(box);
    });
}

startGame();