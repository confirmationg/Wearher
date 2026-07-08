

// STEP 1: configuration 
const BASE_URL = '/api/weather'; // calls our own serverless function, which holds the real API key


// we select all the html elements we need to work with
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

const stateDefault = document.getElementById('stateDefault');
const stateLoading = document.getElementById('stateLoading');
const stateError = document.getElementById('stateError');
const stateResult = document.getElementById('stateResult');


// result fields 

const resultCity = document.getElementById('resultCity');
const resultCountry = document.getElementById('resultCountry');
const weatherIcon = document.getElementById('weatherIcon');
const resultTemp = document.getElementById('resultTemp');
const resultCondition = document.getElementById('resultCondition');
const resultFeelsLike = document.getElementById('resultFeelsLike');
const resultHumidity = document.getElementById('resultHumidity');
const resultWind = document.getElementById('resultWind');
const resultVisibility = document.getElementById('resultVisibility');
const errorMessage = document.getElementById('errorMessage');


function showState(stateName) {


    stateDefault.classList.add('hidden');
    stateLoading.classList.add('hidden');
    stateError.classList.add('hidden');
    stateResult.classList.add('hidden');

    if(stateName === 'default') stateDefault.classList.remove('hidden');
    if(stateName === 'loading') stateLoading.classList.remove('hidden');
    if(stateName === 'error') stateError.classList.remove('hidden');
    if(stateName === 'result') stateResult.classList.remove('hidden');
}


function displayWeather(data){

    resultCity.textContent = data.name;
    resultCountry.textContent = data.sys.country;
    resultTemp.textContent = Math.round(data.main.temp);
    resultCondition.textContent = data.weather[0].description;
    resultFeelsLike.textContent = Math.round(data.main.feels_like) + '°C';
    resultHumidity.textContent = data.main.humidity + '%';
    resultWind.textContent = data.wind.speed + ' m/s';
    resultVisibility.textContent = (data.visibility / 1000).toFixed(1) + ' km'  ; // convert to km and round to 1 decimal place


const iconCode = data.weather[0].icon;
weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}.png`;
weatherIcon.alt = data.weather[0].description;



showState('result');
}

async function fetchweather(city) {

 const url = `${BASE_URL}?city=${encodeURIComponent(city)}`;


 showState('loading');


try{
    const response = await fetch(url);
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message || `City not found (status: ${response.status})`);
    }

    displayWeather(data);

} catch (error) {
    errorMessage.textContent = error.message;
    showState('error');
}
}


searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();


    if(!city){
        errorMessage.textContent = 'Please enter a city name.';
        showState('error');
        return;
    }

    fetchweather(city);


});

