import {useState,useEffect} from 'react';
export default function WorldClock(){
    const [time,setTime]=useState(new Date());

    const cities=[
         { name: "India", tz: "Asia/Kolkata" },
    { name: "New York", tz: "America/New_York" },
    { name: "London", tz: "Europe/London" },
    { name: "Tokyo", tz: "Asia/Tokyo" },
    { name: "Sydney", tz: "Australia/Sydney" },
    { name: "Dubai", tz: "Asia/Dubai" },
    { name: "Singapore", tz: "Asia/Singapore" },
    { name: "Chicago", tz: "America/Chicago" },
    { name: "Paris", tz: "Europe/Paris" },
    { name: "Los Angeles", tz: "America/Los_Angeles" }
    ];

    useEffect(()=>{
        const interval=setInterval(()=>{
            setTime(new Date());
        },1000);
        return ()=>clearInterval(interval);
    },[]);

    return(
        <div style={{textAlign:"center"}}>
            <h1>World Clock</h1>

            {cities.map((city,index)=>(
                <div key={index} style={{margin:"10px"}}>
                    <h3>{city.name}</h3>
                    <p>{time.toLocaleString("en-US",{
                        timeZone:city.tz,
                        hour:"2-digit",
                        minute:"2-digit",
                        second:"2-digit"
})}
            </p>
        </div>
            ))}
            </div>
                );
}