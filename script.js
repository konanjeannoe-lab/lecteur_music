async function searchMusic() {
    const query = document.getElementById("search").value;
    const res = await fetch(`https://api.deezer.com/search?q=${query}`);
    const data = await res.json();

    const results = document.getElementById("results");
    results.innerHTML = "";

    data.data.forEach(song => {
        results.innerHTML += `
            <div class="card">
                <img src="${song.album.cover}" />
                <h3>${song.title}</h3>
                <p>${song.artist.name}</p>
                <audio controls>
                    <source src="${song.preview}" type="audio/mpeg">
                </audio>
            </div>
        `;
    });
}