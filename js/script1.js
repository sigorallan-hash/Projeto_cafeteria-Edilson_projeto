
document.body.style.backgroundImage = "url(../img/autismo1.png)"
window.addEventListener("scroll", () => {
    let pos1 = window.scrollY
    console.log(pos1)
    if (pos1 < 200) {
        document.body.style.backgroundImage = "url(../img/autismo1.png)"
    }
    else if (pos1 < 800) {
        document.body.style.backgroundImage = "url(../img/autismo1.png)"
    }

    else if (pos1 <= 800) {
        document.body.style.backgroundImage = "url(../img/PCD1.jpg)"
    }
    else if (pos1 < 1097) {
        document.body.style.backgroundImage = "url(../img/hetero1.jpg)"
    }

});