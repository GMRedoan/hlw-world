import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries}) => {
     const [visited, setVisited] = useState(false)
    const handleVisit = () => {
        // first

        // if(visited){
        //     setVisited(false)
        //  }
        //  else(setVisited(true))

        // second

        // setVisited(visited ? false : true)

        // third
        setVisited(!visited)
        handleVisitedCountries(country)
     }

     return (
        <div className={`country ${visited && 'visited'}`}>
            <img src={country.flags.flags.png} alt="" />
            <h4>Country name: {country.name.common}</h4>
            <p>Area: {country.area.area} {country.area.area > 300000 ? 'Big country' : 'Small country'}</p>
            <button onClick={handleVisit}>{visited ? 'visited' : 'not visited'}</button>
        </div>
    );
};

export default Country;

 