import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";


export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_Url = "https://api.openweathermap.org/data/2.5/weather";
    const API_Key ="ada0b1fc535281fdb2f3f0d654d84f11";


    let getWetherInfo = async () => {

        try {   
            let response = await fetch ( `${API_Url}?q=${city}&units=metric&appid=${API_Key}`

            );
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            temMin: jsonResponse.main.temp_min,
            temMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            wether: jsonResponse.weather[0].main,
        };
        console.log(result);
        return result;
        } catch (err) {
            throw err;
        }
        
    };

    

    let handelChange = (evt) => {
        setCity(evt.target.value);
    };

    let handelSubmit = async (evt) => {
        try {   
        evt.preventDefault();
        console.log(city);
        setCity("");

         let newInfo = await getWetherInfo();
            updateInfo(newInfo);
        } catch (err) {
            setError(true);
            
        }
    };

    return (
        <div  className="SearchBox">
            <form onSubmit={handelSubmit}>
                <TextField 
                   id="city" 
                   label="City Name" 
                   variant="outlined"  
                   required 
                   value={city}
                   onChange={handelChange}
                   />
                    <br></br>
                    <br></br>
                  <Button variant="contained" type="submit">
                    search
                  </Button>
                  <br></br>
                  {error && <p style={{ color: "red" }}>City Not Found</p>}
            </form>
           
        </div>
    );
}
