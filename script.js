const likeBtn = document.querySelector(".like-btn");
const likes = document.querySelector(".likes");

let liked = false;
let totalLikes = 120;

likeBtn.addEventListener("click", () => {

if(!liked){

liked = true;
totalLikes++;

likeBtn.classList.remove("fa-regular");
likeBtn.classList.add("fa-solid");

likeBtn.classList.add("liked");

}else{

liked = false;
totalLikes--;

likeBtn.classList.remove("fa-solid");
likeBtn.classList.add("fa-regular");

likeBtn.classList.remove("liked");

}

likes.innerHTML = totalLikes + " Likes";

});