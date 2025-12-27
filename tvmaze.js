"use strict";

const $showsList = $("#shows-list");
const $episodesArea = $("#episodes-area");
const $searchForm = $("#search-form");
const input = document.getElementById("search-query");

//------------- collects query and makes a get request to the api ---------------
async function searchShows(query){
  console.log("QUERY BEING SENT:", query);
  let res = await axios.get(`http://api.tvmaze.com/search/shows?q=${query}`);
  console.log(res.data);
  return res.data;
}

//------------ gets data from searchShows function to display search results ---------------- 
async function populateShows(query) {
  $showsList.empty();
  // awaits searchShows function to gather data
  const shows = await searchShows(query);
  console.log(shows);
  // mapping over shows data to display information
  // show.id is used as button id to pass to other functions
  for (let result of shows) {
    const show = result.show;
    const $show = $(
        `<div data-show-id="${show.id}" class="Show col-md-12 col-lg-6 mb-4">
         <div class="media">
           <img 
              src="${show.image?.original || 'http://static.tvmaze.com/uploads/images/medium_portrait/160/401704.jpg'}"
              alt=${show.name} 
              class="w-25 mr-3">
           <div class="media-body">
             <h5 class="text-primary">${show.name}</h5>
             <div><small>${show.summary || ''}</small></div>
             <button id="${show.id}" class="btn btn-outline-light btn-sm Show-getEpisodes">
               Episodes
             </button>
           </div>
         </div>  
       </div>
      `);

    $showsList.append($show); 
   }
}


//------------ click event for search button --------------
$searchForm.on("submit", async function (evt) {
  evt.preventDefault();
  const search = input.value;
  await searchShows(search);
  await populateShows(search);
  
});

//------------- click event for episodes buttons ---------------- 
document.addEventListener("click", async function (e) {
  if (e.target.classList.contains("Show-getEpisodes")) {
    console.log("button clicked");
    const id = e.target.id;
    console.log(id)
    const episodes = await getEpisodesOfShow(id);
    populateEpisodes(episodes);
  }
});

// -------------- uses a show's id as parameter to make call to api for a show's episodes list and details ------------------
async function getEpisodesOfShow(id) { 

  console.log(id);
  const res = await axios.get(`http://api.tvmaze.com/shows/${id}/episodes`);
  return res.data;

}

// ----------------- display a show's episode list. the episodes paramater is taken from the episodes buttons event handler ----------------
function populateEpisodes(episodes){
  
  console.log(episodes);

  $episodesArea.empty();
  $episodesArea.show();

  for(let ep of episodes){
    console.log(ep.name);
    const episodeList = $(
      `<div>
        <ul>
          <li>${ep.name}</li>
        </ul>
      </div>`
    )
    $episodesArea.append(episodeList);
  }
  

}


