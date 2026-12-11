//! به نام خدا

//*

const body = document.querySelector("body")
const ospord = document.querySelector(".ospord")
const jabe = document.querySelector(".jabe")
const panjare = document.querySelector(".panjare")
const dokme = document.querySelector(".dokme")

const degarandegan = [body, panjare]

//*

let r, g, b, x, y, z

//*

dokme.addEventListener("click", function () {
    r = Math.floor(Math.random() * 256)
    g = Math.floor(Math.random() * 256)
    b = Math.floor(Math.random() * 256)
    degarandegan.forEach(function (i) {
        i.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
    })
    jabe.style.border = `1px rgb(${255 - r}, ${255 - g}, ${255 - b}) solid`
    dokme.innerHTML = `rgb(${r}, ${g}, ${b})`

    /*

    r /= 255
    g /= 255
    b /= 255
    x = Math.max(r, g, b)
    y = Math.min(r, g, b)
    z = x - y
    if (!z) {

    } else {
        switch (x) {
            case r:
                x = 60 * ((g - b) / z)
                if (x < 0) {
                    x = 360 + x
                } else {
                    x %= 360
                }
                break;
            case g:
                x = 60 * (((b - r) / z) + 2)
                if (x < 0) {
                    x = 360 + x
                } else {
                    x %= 360
                }
                break;
            case b:
                x = 60 * (((r - g) / z) + 4)
                if (x < 0) {
                    x = 360 + x
                } else {
                    x %= 360
                }
        }
    }
    */

})