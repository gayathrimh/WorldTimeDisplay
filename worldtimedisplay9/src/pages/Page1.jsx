import Page2 from './Page2'
export default function Page1(){

    const cities=[
        {name:'SFO',timezone:'America/Los_Angeles'},
        {name:'CHicago',timezone:'America/Chicago'},
        {name:'New York',timezone:'America/New_York'},
        {name:'London',timezone:'Europe/London'},
        {name:'Asia',timezone:'Asia/Dubai'},
        {name:'Bengaluru',timezone:'Asia/Kolkata'},
        {name:'Singapore',timezone:'Asia/Singapore'},
        {name:'Tokyo',timezone:'Asia/Tokyo'},
        {name:'Australia',timezone:'Australia/Sydney'},
        {name:'Wellington',timezone:'Pacific/Auckland'},
    ];
    return(
    <div>
        <h1>world clock display</h1>
        <ul>{cities.map((cityObject,index)=>(
            <Page2 key={index} city={cityObject}/>
        ))};
        </ul>
    </div>
    );
}