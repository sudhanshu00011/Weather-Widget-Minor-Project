import { useState } from "react"
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"

// ?q={city name},{state code},{country code}&limit={limit}&appid={API key}
export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "82be860a7ead3fe5e09ce2c89eca0bb5"

    let getWeatherInfo = async () => {
        let res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonRes = await res.json();

        if (!res.ok) {
            throw new Error(jsonRes.message || "Unable to fetch weather data");
        }

        let result = {
            city: jsonRes.name,
            temp: jsonRes.main.temp,
            tempMin: jsonRes.main.temp_min,
            tempMax: jsonRes.main.temp_max,
            humidity: jsonRes.main.humidity,
            feels_like: jsonRes.main.feels_like,
            weather: jsonRes.weather[0].description
        }
        console.log(result);
        return result;
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    }
    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setError(false);
            setCity("");
        } catch {
            setError(true);
            setCity("");
        }
    }
    return (
        <div className='search-box'>
            <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} /><br /><br />
                <Button variant="contained" type='submit'>
                    Search
                </Button>
            </form>
            {error && <p style={{color:"red"}}>No such place exists in our API</p>}
        </div>
    );
}