import { useState } from 'react'

import '../App.css'

function Listings() {

  const [companies,setCompanies]=useState([
    {
        adj_close: 307.34,
        adj_high: null,
        adj_low: null,
        adj_open: null,
        adj_volume: null,
        close: 307.34,
        date: "2026-06-05T00:00:00+0000",
        dividend: 0,
        exchange: "XNAS",
        high: 315.17,
        low: 307.15,
        open: 312.86,
        split_factor: 1,
        symbol: "AAPL",
        volume: 65246700
    }
  ]);

  const [isData,setIsData]=useState(true);
  async function handleClick()
  {
        let response=await fetch('http://api.marketstack.com/v1/eod?access_key=9e433c946bdc958d348d249c46193957&symbols=AAPL');

        let result=await response.json();

        console.log(result);

        setCompanies(result.data);
        if(result.data.length>10)
        {
          setIsData(false);
        }
  }
  return (
    <>
      <h1>Market data</h1>
     
      <div>
      <table style={{margin:"0 auto"}}>

      <tr style={{}}>
                <th>Symbol</th>
                <th>Volume</th>
                <th>Exchange</th>
                <th>Date</th>
                <th>High</th>
                <th>Low</th>
                <th>Open</th>
                <th>Close</th>
                <th>Dividend</th>
        </tr>

        {companies.map((company)=>
      (
           
            <tr style={{}}>
                <td style={{color:"blueviolet"}}>{company.symbol}</td>
                <td>{company.volume}</td>
                <td style={{color:"brown"}}>{company.exchange}</td>
                <td>{company.date}</td>
                <td>{company.high}</td>
                <td>{company.low}</td>
                <td style={{color:"green"}}>{company.open}</td>
                <td style={{color:"red"}}>{company.close}</td>
                <td>{company.dividend}</td>
            </tr>
           
      ))}
      </table>
      </div>

      <button onClick={handleClick} style={{width:"200px",padding:"10px",backgroundColor:"#1971fc",color:"#FFFFFF",alignItems:"center",border:"none",borderRadius:"8px",margin:"10px auto",display:(isData==true) ? "block"  : "none"}}>Get Market data</button>
    </>
  )
}

export default Listings