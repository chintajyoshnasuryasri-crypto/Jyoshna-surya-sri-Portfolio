let likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];

let library = document.getElementById("library");

likedSongs.forEach(song => {

library.innerHTML += `
<div class="song-card">

<img src="${song.image}">

<h3>${song.title}</h3>

<p>${song.artist}</p>

<iframe
style="border-radius:12px"
src="${song.audio}"
width="100%"
height="352"
frameBorder="0"
allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
</iframe>

</div>
`;

});