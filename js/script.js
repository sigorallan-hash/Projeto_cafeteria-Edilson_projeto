
document.body.style.backgroundImage = "url(../img/cafe7.jpg)"
window.addEventListener("scroll", () => {
    let pos = window.scrollY
    console.log(pos)
    if (pos < 1240) {
        document.body.style.backgroundImage = "url(../img/cafe2.jpg)"
    }
    else if (pos < 2880) {
        document.body.style.backgroundImage = "url(../img/lanche2.jpg)"
    }
    else if (pos < 4890) {
        document.body.style.backgroundImage = "url(../img/cake3.jpg)"
    }

});