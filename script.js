const API_KEY = "acd17fb0";

async function searchMovie() {

    let movieName =
    document.getElementById("movieInput").value;

    let url =
    `https://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}`;

    let response = await fetch(url);

    let data = await response.json();

    console.log(data);

    document.getElementById("movieContainer").innerHTML =
    `
    <h2>${data.Title}</h2>
    <img src="${data.Poster}">
    <p>Year: ${data.Year}</p>
    <p>Rating: ${data.imdbRating}</p>
    <p>${data.Plot}</p>
    `;
}