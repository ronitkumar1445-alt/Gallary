let images=document.querySelectorAll(".img-container");
let viewImage=document.querySelector(".view-img");
let closeBtn=document.querySelector(".view-img span");
let fullImage=document.querySelector(".view-img img");
for(let image of images){
    image.addEventListener("click",function(e){
        viewImage.style.display="flex";
        fullImage.src=e.target.src;
    })
}
closeBtn.addEventListener("click",function(){
    viewImage.style.display="none";
})