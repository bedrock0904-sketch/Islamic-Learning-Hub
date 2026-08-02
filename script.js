const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", () => {

        window.location.href = "prophets.html";

    });

}
// ================= SEARCH DATA =================

const searchData = [

    {
        title: "Prophet Adam (A.S.)",
        keywords: "adam prophet first nabi",
        link: "adam.html"
    },

    {
        title: "Prophet Nuh (A.S.)",
        keywords: "nuh noah ark flood",
        link: "nuh.html"
    },

    {
        title: "Prophet Ibrahim (A.S.)",
        keywords: "ibrahim abraham fire kaaba",
        link: "ibrahim.html"
    },

    {
        title: "99 Names of Allah",
        keywords: "allah names asma ul husna",
        link: "n.html"
    },

    {
        title: "Sharing Story",
        keywords: "sharing kindness moral story",
        link: "sharing.html"
    },

    {
        title: "Kindness Story",
        keywords: "kindness helping moral",
        link: "kindness.html"
    },

     {
        title: "Respect Story",
        keywords: "Respect parents and elders",
        link: "respect.html"
    },

 {
        title: "Honesty Story",
        keywords: "sharing kindness moral story",
        link: "honesty.html"
    },

     {
        title: "Prophet Al-Yasa",
        keywords: "sharing kindness moral story",
        link: "al-yasa.html"
    },

     {
        title: "Prophet Idris",
        keywords: "sharing kindness moral story",
        link: "idris.html"
    },

     {
        title: "Prophet Hud",
        keywords: "sharing kindness moral story",
        link: "hud.html"
    },
 {
        title: "Prophet Saleh (A.S) ",
        keywords: "sharing kindness moral story",
        link: "saleh.html"
    },

    {
        title: "Prophet Lut (A.S) ",
        keywords: "sharing kindness moral story",
        link: "lut.html"
    },

    {
        title: "Prophet Yusuf (A.S) ",
        keywords: "sharing kindness moral story",
        link: "yusuf.html"
    },

    {
        title: "Prophet Muhammad (PBUH)",
        keywords: "sharing kindness moral story",
        link: "muhammad.html"
    },

    {
        title: "Umar (R.A) ",
        keywords: "sharing kindness moral story",
        link: "umar.html"
    },

    {
        title: "Usman (R.A) ",
        keywords: "sharing kindness moral story",
        link: "usman.html"
    },

    {
        title: "Sa'ad (R.A) ",
        keywords: "sharing kindness moral story",
        link: "saad.html"
    },

    {
        title: "Sa'id(R.A) ",
        keywords: "sharing kindness moral story",
        link: "saeed.html"
    },

    {
        title: "Abu Ubaidah (R.A) ",
        keywords: "sharing kindness moral story",
        link: "abu.html"
    },

    {
        title: "Abu Bakr (R.A) ",
        keywords: "sharing kindness moral story",
        link: "abubakr.html"
    },
];

// ================= SEARCH =================

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const text = this.value.trim().toLowerCase();

        searchResults.innerHTML = "";

        if (text === "") {
            return;
        }

        const results = searchData.filter(item =>
            item.title.toLowerCase().includes(text) ||
            item.keywords.toLowerCase().includes(text)
        );

        if (results.length === 0) {

            searchResults.innerHTML = `
                <div class="card">
                    <h3>No Results Found</h3>
                </div>
            `;
            return;
        }

        results.forEach(item => {

            searchResults.innerHTML += `

            <div class="card">

                <h2>${item.title}</h2>

                <a href="${item.link}" class="btn">
                    📖 Open
                </a>

            </div>

            `;

        });

    });

}
function addToFavorites(title, link, description) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let exists = favorites.find(item => item.link === link);

    if (exists) {
        alert("Already Added!");
        return;

    }

    favorites.push({
        title: title,
        link: link,
        description: description
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));

    alert("❤️ Story Added Successfully!");

}
function findQibla(){

    if(!navigator.geolocation){
        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(function(position){

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        document.getElementById("lat").textContent = lat.toFixed(5);
        document.getElementById("lon").textContent = lon.toFixed(5);

        // Kaaba Coordinates
        const kaabaLat = 21.4225;
        const kaabaLon = 39.8262;

        const userLat = lat * Math.PI / 180;
        const userLon = lon * Math.PI / 180;

        const kLat = kaabaLat * Math.PI / 180;
        const kLon = kaabaLon * Math.PI / 180;

        const y = Math.sin(kLon-userLon);
        const x =
            Math.cos(userLat)*Math.tan(kLat) -
            Math.sin(userLat)*Math.cos(kLon-userLon);

        let bearing = Math.atan2(y,x) * 180 / Math.PI;

        bearing = (bearing + 360) % 360;

        document.getElementById("direction").innerHTML =
        "🕋 Qibla Direction: <b>" + bearing.toFixed(1) + "°</b>";

    },function(){
        alert("Please allow location permission.");
    });

}
function addToFavorites(title, link, description){

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

favorites.push({
    title: title,
    link: link,
    description: description
});

localStorage.setItem("favorites", JSON.stringify(favorites));

alert("Added to Favorites ❤️");
}
