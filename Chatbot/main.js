let messages = document.getElementById('messages');
let userInput = document.getElementById('user-input');
let sendButton = document.getElementById('send');

const chatbot = {
    'გამარჯობა': 'გამარჯობა,რით შემიძლია დაგეხმარო?',
    'როგორ ხარ': 'კარგად,შენ?',
    'რას შვები': 'ძირითადად შენ გეხმარები, შენ?',
    'რა გქვია': 'მე ვარ ჩატბოტი რომელიც დაგეხმარები ყველაფერში.',
    'რით შეგიძლია დამეხმარო?' : 'შემიძლია ვუპასუხო ხშირად დასმულ კითხვებს და მოგაწოდო ინფორმაცია.',
    'მადლობა' : 'არაფრის! რამე თუ დაგჭირდება შეგიძლია მითხრა კიდე.',
    'ამინდი როგორი არის დღეს ' : 'ზუსტად ვერ გეტყვი, შეგიძლია ნახო Weather აპში.',
    'კარგად' : 'ნახვამდის, წარმატებული დღე!',
    'როგორ ვისწავლო FrontEnd' : 'ბევრი ვარიანტი არის მაგისთვის!',
    'როგორ ავაწყო საიტი' : 'ამისთვის საჭიროა გაიარო რამოდენიმე კურსი როგორ FrontEnd ასევე BackEnd ის!',
}

function sendMessages(){
   let question = userInput.value.trim();
   let found = false;

   for(key in chatbot){
    if(question.includes(key)){
        // ცარიელი პ შექმნა პასუხისთვის
        let message = document.createElement('p');
        // პასუხის დამატება პ ში
        message.textContent = chatbot[key];
        // პასუხის დამატება div ში
        messages.appendChild(message);

          found = true;
          break;
   }
   }

   if(found === false){
        // ცარიელი პ შექმნა პასუხისთვის
        let message = document.createElement('p');
        // პასუხის დამატება პ ში
        message.textContent = 'რაც ვიცი ის მკითე!';
        // პასუხის დამატება div ში
        messages.appendChild(message);
        
   }

   userInput.value = "";
}

sendButton.addEventListener('click', sendMessages);