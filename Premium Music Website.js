window.onload = function() {
    alert("Welcome to Auraluxe 🎧 Enjoy the Music!");
    typeEffect();
};

const text = "Welcome to AURALUXE 🎶🎵";
let i = 0;

function typeEffect() {

    if (i < text.length) {
        document.getElementById("title").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80);
    }

}

function darkMode() {
    document.body.classList.toggle("dark");
}


/* LIKE SONG FUNCTION */

function likeSong(title, embed){

let likedSongs = JSON.parse(localStorage.getItem("likedSongs")) || [];

// prevent duplicates
let exists = likedSongs.find(song => song.embed === embed);

if(exists){
alert("Already in Library ❤️");
return;
}

likedSongs.push({
title:title,
embed:embed
});

localStorage.setItem("likedSongs", JSON.stringify(likedSongs));

alert("Added to Library ❤️");

}


/* AUTO ADD LIKE BUTTON TO EVERY SONG */

document.querySelectorAll(".song-card").forEach((card,index)=>{

let iframe = card.querySelector("iframe");

if(!iframe) return;

let link = iframe.src;

let title = "Song " + (index + 1);

let button = document.createElement("button");

button.innerHTML = "❤️ Like";
button.classList.add("like-btn");

button.onclick = function(){
likeSong(title, link);
};

card.appendChild(button);

});