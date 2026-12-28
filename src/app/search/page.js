"use client";
import { useState } from "react";

export default function SearchPage() {
   //store serial number input by user for search
  const [serial, setSerial] = useState("");
   //store appliance data received from api search poin
  const [appliance, setAppliance] = useState(null);//put null until data found 
  //store message 
  const [message, setMessage] = useState("");

  const searchAppliance = async () => {
    //check serial number format - /^\ - start, d{4} 4 digits, - dash, $ end 
    if (!serial.match(/^\d{4}-\d{4}-\d{4}$/)) {
      alert("Use format 0000-0000-00000");//alert message if not corect 
      return;
    }
    
   
const res = await fetch(`/api/search?serial=${serial}`, {//call api to get info 
  method: "GET"
});
    
    if (res.ok) {//if result is ok 
       const data = await res.json();//save result in variable data

       const formattedData = {//formatiing date fields before input to show in applaince
        ...data,//copy data
        PurchaseDate: data.PurchaseDate ? data.PurchaseDate.split('T')[0] : "",//to remove the time from the date - use split, that i found here https://coreui.io/answers/how-to-format-date-as-yyyy-mm-dd-in-javascript/, no using .toISOString() as we get date a string in ann object
        WarrantyExpirationDate: data.WarrantyExpirationDate ? data.WarrantyExpirationDate.split('T')[0] : ""
      };
      setAppliance(formattedData);//put formatted
      setMessage("");
    } else {
      setMessage("no appliance found");//if no found
      setAppliance(null);
    }
  };

  return (
    <div style={{  height: "100%", background: "#2c2c2c" }}>
      <div style={{ maxWidth: "500px", margin: "55px auto", padding: "22px" }}>
      <h1>Search Appliance</h1>
            {/*put the links t other pages in navigation bar */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "25px" }}>
        <a href="/">Home</a>  <a href="/search">Search</a>  <a href="/update">Update</a>  <a href="/delete">Delete</a>
      </div>
      


      <h2>Enter Serial Number</h2>
      <input 
        type="text" 
          placeholder="Serial Number (0000-0000-0000)"  //example input
         value={serial} //show the current value
            onChange={e => setSerial(e.target.value)}//put new value to serial hook  variable
        style={{ width: "100%", padding: "9px", marginBottom: "13px" }}
      />
  {/*calling api to do sql query tp search */}
      <button onClick={searchAppliance}>Search</button>


  {/*showing all attributes we got from  auery */}
      {appliance && (
        <div>
           <h3>Appliance Details</h3>
            <p>Type: {appliance.ApplianceType}</p>
            <p>Brand: {appliance.Brand}</p>
          <p>Model: {appliance.ModelNumber}</p>
          <p>Serial: {appliance.SerialNumber}</p>
             <p>Purchase Date: {appliance.PurchaseDate}</p>
           <p>Warranty: {appliance.WarrantyExpirationDate}</p>
            <p>Cost: {appliance.Cost}</p>
            {/* owner of apliance details*/}
             <h3>Owner Details</h3>
            <p>Name: {appliance.FirstName} {appliance.LastName}</p>
         <p>Address: {appliance.Address}</p>
        <p>Mobile: {appliance.Mobile}</p>
           <p>Email: {appliance.Email}</p>
          <p>Eircode: {appliance.Eircode}</p>
        </div>
      )}

      
  {/*message disply after*/}
      {message && (
         <div style={{ marginTop: "19px" }}>
          {message} <a href="/">Home</a>
        </div>
      )}
    </div>
     </div>
  );
}