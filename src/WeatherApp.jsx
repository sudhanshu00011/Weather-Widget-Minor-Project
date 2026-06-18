import { useState } from 'react'
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"

export default function WeatherApp () {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Wonderland",
        temp: 25.5,
        tempMin: 25.5,
        tempMax: 28,
        humidity: 47,
        feels_like: 40,
        weather: "haze",
    });
    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{textAlign: "center"}}>
            <h2>Weather app</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}