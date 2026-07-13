let styleBtn = document.getElementById("styleBtn")
let styleTip = document.getElementById("styleTip")
let styleSelect = document.getElementById("styleSelect")

let savedStyle = localStorage.getItem("roomStyle")
if (savedStyle) {
    styleSelect.value = savedStyle
    console.log('Loaded saved style: ' ${savedStyle})
}

styleBtn.addEventListener("click", function() {
    let roomStyle = styleSelect.value

    localStorage.setItem("roomStyle", roomStyle)

    if (roomStyle === "Japandi") {
        styleTip.textContent = "Tip: Natural materials, neutral tones, and nothing unnecessary."
    } else if (roomStyle === "Modern") {
        styleTip.textContent = "Tip: Clean lines, bold accents, and functional furniture."
    } else if (roomStyle === "Minimalist") {
        styleTip.textContent = "Tip: Every object earns its place. Remove before you add."
    } else if (roomStyle === "Bohemian") {
        styleTip.textContent = "Tip: Layer textures, mix patterns, and prioritize comfort."
    } else {
        styleTip.textContent = "Please select a style to get your tip."
    }
})