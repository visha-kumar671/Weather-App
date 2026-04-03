import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';``

export default function WeatherApp() {
    const [wetherInfo, setWetherInfo] = useState({
        city: "Siwan",
        temp: 25.5, 
        temMin: 20,
        temMax: 30,
        humidity: 60,
        feelsLike: 27,
        wether: "Sunny"
    });

    let updateInfo = (newInfo) => {
        setWetherInfo(newInfo);
    }
    return(
        <div style={{textAlign: "center"}}>
        <h2>Wether App</h2>
        <SearchBox  updateInfo={updateInfo}/>
        <InfoBox info={wetherInfo}/>
        </div>
    );
}