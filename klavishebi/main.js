const keys = document.querySelectorAll('.key');
const keys2 = document.querySelectorAll('.key2');
const keyNotes = ['do','re','mi'];
const keyNotes2 = ['fa','sol','la'];

keys.forEach((key, index ) => {
    key.addEventListener('click', function(){
        let audio = new Audio(`./sound/${keyNotes[index]}.mp3`);
        audio.play();
    })
})

keys2.forEach((key2, index) => {
    key2.addEventListener('click', function(){
        let audio2 = new Audio(`./sound/${keyNotes2[index]}.wav`);
        audio2.play();
    });
});