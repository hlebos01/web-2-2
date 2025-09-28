let res

window.addEventListener("load", async () => {
    res = await fetch("description.json")
        .then(res => res.json())
        .then(res => res)
        .catch(err => console.error(err))
    generateContent(res)
})

function generateContent(res) {
    const wonders = document.querySelector(".wonders")
    res.forEach(element => {


        wonders.innerHTML += `
            <button onclick='generateCard(${element.id - 1})' class="wonder">
                <h2>${element.name} </h2>
            </button>
            
        `
    })
}
const card = document.querySelector('.card')


function generateCard(id) {
    card.classList.add("activate")
    card.innerHTML = `
    
        <h1>${res[id].name}</h1>
        <img src=${res[id].imageUrl} style="width:400px">
        <h2>${res[id].yearBuilt ? res[id].yearBuilt : ""}</h2>
        <h2>${res[id].architect ? res[id].architect : ""}</h2>
        <h2>${res[id].capacity ? res[id].capacity : ""}</h2>
        <h2>${res[id].elevation ? res[id].elevation : ""}</h2>
        <h2>${res[id].discoverer ? res[id].discoverer : ""}</h2>
        <h2>${res[id].civilization ? res[id].civilization : ""}</h2>
        <h2>${res[id].height ? res[id].height : ""}</h2>
        <hr>
        <p>${res[id].description ? res[id].description : ""}</p>
        <p>${res[id].facts ? res[id].facts : ""}</p>
        <a href="${res[id].source ? res[id].source : ""}">Источник</a>
    `

    
}