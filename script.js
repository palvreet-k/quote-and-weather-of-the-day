function displayQuoteAndWeather(quote, weather) {
    document.getElementById('weatherCity').textContent = weather.location.name;
    document.getElementById('weatherDescription').textContent = weather.current.weather_descriptions[0];
    document.getElementById('weatherTemperature').textContent = weather.current.temperature + '°C';
    document.getElementById('weatherHumidity').textContent = weather.current.humidity + '%';
    document.getElementById("weatherIcon").src = weather.current.weather_icons[0];
    // document.getElementById('quoteText').textContent = quote.q; For paid AP1
    // document.getElementById('quoteAuthor').textContent = quote.a;
    document.getElementById('quoteImage').src = quote;
}
function fetchWeatherAndQuote() {
    const city = document.getElementById('city').value;
    try {
        fetch(`https://api.weatherstack.com/current?access_key=3055ed88fd0690bc27248d3300338503&&query=${city}`)
            .then(response => response.json())
            .then(weatherData => {
                // fetch(`https://zenquotes.io/api/today`) //For paid API
                // .then(response => response.json())
                // .then(quoteData => {
                //     displayQuoteAndWeather(quoteData[0], weatherData);
                // });
                const ImageUrl = 'https://zenquotes.io/api/image';
                displayQuoteAndWeather(ImageUrl, weatherData);
            })
    }
    catch {
        (error => console.error(error));
    }

}