// თუ ციფრები ერთად წერია
let pattern = /[0-9]{9}/g;
console.log(pattern.test(555595533));

// ერთად და დეფისებით
let pattern2 = /[0-9]{3}-?[0-9]{2}-?[0-9]{2}-?[0-9]{2}/g;
console.log(pattern2.test('555-59-55-33'));

// ერთად,დეფისებით და სფეისებით
let pattern3 = /[0-9]{3}(-| )?[0-9]{2}(-| )?[0-9]{2}(-| )?[0-9]{2}/g;
console.log(pattern3.test('555 59 55 33'));

let patternmail = /(@|\.)/g;
console.log(patternmail.test('jajad@gmail.com'));




document.getElementById('register').addEventListener('submit', function(e){
  e.preventDefault();

  const tel = document.getElementById('tel').value;
  const maili = document.getElementById('maili').value;


  if(!pattern3.test(tel)){
     alert('არასწორია');
  } else if(!patternmail.test(maili)){
     alert('მეილი არასწორია');
  } else{
    alert('ფორმა სწორია');
  }
  });
