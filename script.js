// const getColor = () => {
//     //hex code generating function
//     const randomNum = Math.floor(Math.random() * 16777215);
    
//     const randomCode = "#" + randomNum.toString(16)
    
//     document.body.style.backgroundColor = randomCode;
//     document.getElementById("color-code").textContent = randomCode;
    
    
// }

// document.getElementById("btn").addEventListener(
//     "click",
//     getColor
// )


// getColor();

const getRandomColor = () => {
    const randomNum = Math.floor(Math.random() * 16777215);
    return "#" + randomNum.toString(16);
};

const getColor = () => {
    const color = getRandomColor();

    // body color
    document.body.style.backgroundColor = color;
    document.getElementById("color-code").textContent = color;

    // button gradient
    const btn = document.getElementById("btn");
    const color1 = getRandomColor();
    const color2 = getRandomColor();

    btn.style.background = `linear-gradient(to right, ${color1}, ${color2})`;
    document.getElementById("color-code-gradient").textContent = "Gradient  - ( "+ color1 + " ) ( " + color2 +" ) ";
};

document.getElementById("btn").addEventListener("click", getColor);

getColor();