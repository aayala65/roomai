let styleBtn = document.getElementById("styleBtn")
let styleTip = document.getElementById("styleTip")
let styleSelect = document.getElementById("styleSelect")

let savedProfile = localStorage.getItem("roomProfile")
let roomProfile = savedProfile ? JSON.parse(savedProfile) : {
    style: "",
    budget: 0,
    furniture:["bed", "closet", "desk", "lamp", "bookshelf"]
}

if (roomProfile.style) {
    styleSelect.value = roomProfile.style
    console.log (`Loaded saved profile: ${roomProfile.style}`)
}

styleBtn.addEventListener("click", function() {
    roomProfile.style = styleSelect.value

    localStorage.setItem("roomProfile", JSON.stringify(roomProfile))

    if (roomProfile.style === "Japandi") {
        styleTip.textContent = "Tip: Natural materials, neutral tones, and nothing unnecessary."
    } else if (roomProfile.style === "Modern") {
        styleTip.textContent = "Tip: Clean lines, bold accents, and functional furniture."
    } else if (roomProfile.style === "Minimalist") {
        styleTip.textContent = "Tip: Every object earns its place. Remove before you add."
    } else if (roomProfile.style === "Bohemian") {
        styleTip.textContent = "Tip: Layer textures, mix patterns, and prioritize comfort."
    } else {
        styleTip.textContent = "Please select a style to get your tip."
    }
})