const getWeather = () =>{

    const city = document.getElementById('cityInput').value;

    const apiKey = '48bdd43b3e5170ac7073fa5ed1419fb8';

    const weatherLink = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(weatherLink)

    .then(response => response.json())

    .then(data => {

        const weatherInfo =document.getElementById('weatherInfo');
        
        const country = data.sys.country;

        const description = data.weather[0].description;

        const temparature = data.main.temp;

        const humidity = data.main.humidity;

        const windSpeed = data.wind.speed;
                         
        weatherInfo.innerHTML =`

        <h1> Country's Name: ${country} </h1>

        <h1> Description: ${description} </h1>

        <h1> Temperature: ${temparature}&#8451</h1>

        <h1> Humidity: ${humidity}%</h1>

        <h1> Wind Speed: ${windSpeed}m/s</h1>
        `;
    })
   
}
