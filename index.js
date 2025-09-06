const button = document.getElementById("button");
const heading = document.getElementById("heading");

const currentColor = getComputedStyle(heading).color;

button.addEventListener(('click'), () => {
    const currentColor = getComputedStyle(heading).color;
    
    if(currentColor === "rgb(0, 255, 255)") {
        heading.style.color = "red"
        console.log(heading.style.color);
    }else if(currentColor === "rgb(255, 0, 0)"){
        heading.style.color = "aqua"
    }
})