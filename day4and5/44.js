const preview =
document.getElementById("preview");

const thumbnails =
document.querySelectorAll(
    ".thumbnails img"
);

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

let currentIndex = 0;

// Show Image
function showImage(index){

    preview.src =
    thumbnails[index].src;

    currentIndex = index;
}

// Initial Image
showImage(0);

// Thumbnail Click
thumbnails.forEach((img,index)=>{

    img.addEventListener(
        "click",
        ()=>{

            showImage(index);
        }
    );

});

// Next
nextBtn.addEventListener(
    "click",
    ()=>{

        currentIndex++;

        if(
            currentIndex >=
            thumbnails.length
        ){
            currentIndex = 0;
        }

        showImage(currentIndex);
    }
);

// Prev
prevBtn.addEventListener(
    "click",
    ()=>{

        currentIndex--;

        if(
            currentIndex < 0
        ){
            currentIndex =
            thumbnails.length - 1;
        }

        showImage(currentIndex);
    }
);

// Keyboard Support
document.addEventListener(
    "keydown",
    (e)=>{

        if(
            e.key ===
            "ArrowRight"
        ){

            next}})