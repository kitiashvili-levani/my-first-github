const load = document.getElementById('load');
const postHtml = document.getElementById('post');

async function getPosts() {
    load.style.display = 'block';


    try{
        const res = await fetch('https://rickandmortyapi.com/api/character');
        const data = await res.json();

        console.log(data.results);
        renderPosts(data.results);
    }

    catch(e){
        console.log(e);
    }

    finally{
        load.style.display = 'none';
    }
}

function renderPosts(postArray){
    postHtml.innerHTML = '';

    postArray.forEach(post => {
        const posters = `
            <div class="post">
                 <img src="${post.image}">
                 <h5>Name: ${post.name}</h5>
            </div>
        `;

        postHtml.innerHTML += posters;
    });
}

getPosts();