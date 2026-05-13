const h1 = document.querySelector(".tempr")
const button = document.querySelector("button")
const form = document.querySelector("form")
const input = document.querySelector("input")
const img = document.querySelector("img")
const Cloudy_Weather = document.querySelector(".Cloudy_Weather")
const cityName = document.querySelector(".cityname")
const countryName = document.querySelector(".countryname")
const humidity = document.querySelector(".humidity")
const wind = document.querySelector(".wind")
const Pressure = document.querySelector(".Pressure")
const Feels_Like = document.querySelector(".Feels_Like")
const highlightText = document.querySelector(".highlightText")

const day = document.getElementsByClassName("day")
const degree = document.getElementsByClassName("degree")
const icons = document.getElementsByClassName("icons")
const weather = document.getElementsByClassName("weather")


// let api = https://api.weatherapi.com/v1/current.json?key=1f555cd8a486477f85e85444261305&q=indore&aqi=yes


const accesWeather = async (e) => {
    e.preventDefault()
    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=1f555cd8a486477f85e85444261305&q=${input.value}&days=4&aqi=yes&alerts=yes`)
    let data = await response.json()
    console.log(data)

    h1.innerText = data.current.temp_c + "°"
    cityName.innerText = data.location.name
    countryName.innerText = data.location.country
    humidity.innerText = data.current.humidity + "%"
    Pressure.innerText = data.current.pressure_mb + "\n mb"
    wind.innerText = data.current.wind_kph + "\n km/h"
    Feels_Like.innerText = data.current.feelslike_c + "°"
    img.setAttribute(`src`, data.current.condition.icon)
    Cloudy_Weather.innerText = data.current.condition.text

    if (Cloudy_Weather.innerText === "Sunny") {
            highlightText.innerText =
                "Great day for outdoor activities ☀️"
        }

        else if (Cloudy_Weather.innerText === "Rain") {
            highlightText.innerText =
                "Don't forget your umbrella 🌧️"
        }

        else if (Cloudy_Weather.innerText === "Mist") {
            highlightText.innerText =
                "Drive carefully in low visibility 🌫️"
        }

        else if (Cloudy_Weather.innerText === "Cloudy") {
            highlightText.innerText =
                "Cool and calm cloudy weather ☁️"
        }
        else if (Cloudy_Weather.innerText === "Overcast") {
            highlightText.innerText =
                "Clouds are covering the entire sky ☁️"
        }
        else if (Cloudy_Weather.innerText === "Patchy rain nearby") {
            highlightText.innerText =
                "Carry an umbrella, rain may start anytime ☔"
        }

        else {
            highlightText.innerText =
                "Weather updates available 🌤️"
        }





    for (let i = 0; i < degree.length; i++) {
        degree[i].innerText = data.forecast.forecastday[i].day.maxtemp_c + "°"
        day[i].innerText = data.forecast.forecastday[i].date
        icons[i].setAttribute(`src`, data.forecast.forecastday[1].day.condition.icon)
        weather[i].innerText = data.forecast.forecastday[1].day.condition.text   
    }

       






    form.reset()
}

 




form.addEventListener("submit", accesWeather)



