import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countryRes}) => {
    const [visitedCountries, setVisitedCountries] = useState([])
    const handleVisitedCountries = (country) =>{
    const newVisitedCountries = [...visitedCountries, country]
    setVisitedCountries(newVisitedCountries)
    }

    const countriesData = use(countryRes)
    const countries = countriesData.countries
    return (
        <div>
            <h2>Total Countries: {countries.length} </h2>
            <h3>Total Country visited: {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>) 
                }
            </ol>
            <div className='countries'>
                {
                countries.map(country => <Country 
                country={country}
                key={country.cca3.cca3}
                handleVisitedCountries = {handleVisitedCountries}
                ></Country>)
            }
            </div>
         </div>
    );
};

export default Countries;