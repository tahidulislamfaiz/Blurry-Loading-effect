let Background = document.querySelector('.Background');
let loadinText = document.querySelector('.loading-text');

let countin = 0;
let count = setInterval(bluring, 50)

let zerox = (num, in_min, in_max, out_min, out_max) => {
    return ((num - in_min) * (out_max - out_min) / (in_max - in_min) + out_min)
}



function bluring() {
    countin++;

    if (countin >=100) {
        clearInterval(count);
    }

    loadinText.innerText = `${countin}%`;
    Background.style.filter = `blur(${zerox(countin, 0, 100, 20, 0)}px)`
    
    loadinText.style.opacity=zerox(countin,0,100,1,0)
}



// if (countin >= 100) {
//     loadingText.classList.add('hide');
//     loadingText.classList.remove('show');
// } else {
//     loadingText.classList.add('show');
//     loadingText.classList.remove('hide');
// }
