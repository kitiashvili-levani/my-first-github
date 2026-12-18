//ასინქრონული
// const loader = document.getElementById('loader');
// const posts = document.getElementById('posts');

// async function getPosts() {
//     loader.style.display = "block";

//     try{
//         const response = await fetch('https://adi.duck.ge/api/posts')
//         const data = await response.json();
        
//         console.log(data);
//         renderPosts(data);
//     }
    
//     catch(e){
//         console.log('error',e);
//     }

//     finally{
//         loader.style.display = "none";
//     }
// }


// function renderPosts(postsArray){
//     posts.innerHTML = '';

//     postsArray.forEach(post => {

//     const postHtml = `
//             <div class="post">
//                  <h3>${post.title}</h3>
//                  <p>${post.body}</p>
//             </div>
//     `;
    
//     posts.innerHTML += postHtml;
//     });
// }

// getPosts(); 

// საკლასო დავალება 
// async function whereAmI(lat, lon) {
//     try{
//     const res = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lon}`);
//     const data = await res.json();
//     console.log(data.features[0].properties);

//     const info = data.features[0].properties;


//     console.log(`ახლა შენ ხარ ${info.city}, ${info.country}-ში,${info.district} ქუჩაზე.`);
//     }

//     catch(e){
//         console.log(e);
//     }

//     finally{}
// }

// whereAmI(41.561918, 44.977481);

// საკლასო დავალება 2
// const btn = document.getElementById('getadvice');
// const adviceP = document.getElementById('advice');

// async function adviceGenerator() {
//     try{
//     const res = await fetch('https://api.adviceslip.com/advice');
//     const data = await res.json();
//     const advice = data.slip.advice ;

//     adviceP.textContent = advice;
//     }

//     catch(e){
//         console.log(e);
//     }

// }

// btn.addEventListener('click',adviceGenerator);

// adviceGenerator();