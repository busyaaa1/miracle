// // // async function user(id) {
// // //     try {
// // //         const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
// // //         if (!response.ok) throw new Error(`Упс! Ошибка`)
// // //         const user = await response.json();
// // //     console.log(`Имя: ${user.name}, Email: ${user.email}`); 
// // //     } catch(err) {
// // //         console.error(err);
        
// // //     }
// // // }
// // // user(10)

// // async function getCat() {
// //   const response = await fetch("https://api.thecatapi.com/v1/images/search");
// //   const data = await response.json();
// //   console.log(data[0].url); // ссылка на картинку кота
// // }

// // getCat();

// const apis = [
//   { name: "OpenWeatherMap", url: "https://openweathermap.org/api", note: "Погода по всему миру (нужен ключ)" },
//   { name: "The Cat API", url: "https://thecatapi.com/", note: "Случайные картинки котиков " },
//   { name: "Dog CEO API", url: "https://dog.ceo/dog-api/", note: "Фотографии собак " },
//   { name: "PokéAPI", url: "https://pokeapi.co/", note: "Данные о покемонах" },
//   { name: "NASA Open APIs", url: "https://api.nasa.gov/", note: "Космос: фото, миссии, астрономия" },
//   { name: "Advice Slip API", url: "https://api.adviceslip.com/", note: "Случайные советы" },
//   { name: "CoinGecko API", url: "https://www.coingecko.com/en/api", note: "Криптовалюты: цены, графики" },
//   { name: "Public APIs Directory", url: "https://publicapis.io/", note: "Огромный список API" },
//   { name: "GitHub public-apis", url: "https://github.com/public-apis/public-apis", note: "Каталог API на GitHub" }
// ];

// const container = document.getElementById("apiList");

// container.innerHTML = apis.map(api => `
//   <p>
//     <strong>${api.name}</strong> — ${api.note} <br>
//      <a href="${api.url}" target="_blank">${api.url}</a>
//   </p>
// `).join("");

// Котик 
fetch("https://api.thecatapi.com/v1/images/search")
  .then(res => res.json())
  .then(data => {
    document.getElementById("cat").innerHTML = `
      <h3>Kitty of day 🐈</h3>
      <img src="${data[0].url}" width="300">
    `;
  });

// Собака 
fetch("https://dog.ceo/api/breeds/image/random")
  .then(res => res.json())
  .then(data => {
    document.getElementById("dog").innerHTML = `
      <h3>Puppy of day 🐕</h3>
      <img src="${data.message}" width="300">
    `;
  });

// Совет 
fetch("https://api.adviceslip.com/advice")
  .then(res => res.json())
  .then(data => {
    document.getElementById("advice").innerHTML = `
      <h3>Tip of the day 🦄</h3>
      <p>"${data.slip.advice}"</p>
    `;
  });
