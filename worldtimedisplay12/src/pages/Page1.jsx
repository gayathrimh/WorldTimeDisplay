import Page2 from './Page2';
export default function Page1(){ 
     const cities = [
      { name : 'San Francisco', timezone: 'America/Los_Angeles' },
      { name: 'Chicago', timezone: 'America/Chicago' },
     ];
    return(
   <div>
      <h1> World Clock Display </h1>
      <ul> {cities.map((cityObject, index) => (
        <Page2 key = {index} city = {cityObject}/> ))}
      </ul>
      </div>
    );
}