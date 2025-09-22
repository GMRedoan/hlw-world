import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/Countries'

function App() {
   const countryRes = fetch ('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())
  
 
  return (
    <>
       <Suspense fallback={<div>Loading</div>}>
           <Countries countryRes={countryRes}></Countries>
       </Suspense>
     </>
  )
}

export default App
