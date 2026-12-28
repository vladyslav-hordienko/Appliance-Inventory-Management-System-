"use client";
import { useState } from "react";

export default function DeletePage() {
  //store serial number input by user for deletion
  const [serial, setSerial] = useState("");
  //store the message after deletion 
  const [message, setMessage] = useState("");

  // delete appliance
  const deleteAppliance = async () => {

    // check serial number format     /^\ start, d{4}  4 digits, - dash, $ end
    if (!serial.match(/^\d{4}-\d{4}-\d{4}$/)) {
      alert("Use format: 4944-4404-3303");
      return;
    }
    
    const res = await fetch(`/api/delete?serial=${serial}`, {//caling api to do sql query 
      method: "DELETE",
    });
    
    if (res.ok) {//if everythjnk worked out 
      setMessage("Appliance Deleted");//success message that deleted
      setSerial("");//empty serial number input 
    } else {//if nothing found - message
      setMessage("no matching appliance found");
    }
  };

  return (
      <div style={{  height: "100%", background: "#2c2c2c" }}>
    <div style={{ maxWidth: "500px", margin: "55px auto", padding: "22px" }}>
      <h1>Delete Appliance</h1>
      
    {/*put the links t other pages in navigation bar */}
          <div style={{ display: "flex", gap: "20px", marginBottom: "25px" }}> 
        <a href="/">Home</a> <a href="/search">Search</a>  <a href="/update">Update</a>  <a href="/delete">Delete</a> 
      </div>
      
{/*field to input serial number */}
      <h2>Enter Serial Number</h2>
      <input 
        type="text" 
        placeholder="Serial Number (0000-0000-0000)" //example of input
        value={serial} //show the current value
        onChange={e => setSerial(e.target.value)}//put new value to serial hook  variable
        style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
      />
      {/* button calling api point to delete by serial*/}
      <button onClick={deleteAppliance}>Delete</button>

{/*show the message if success or not and buton/link to home page  */}
      {message && (
        <div style={{ marginTop: "17px" }}>
          {message} <a href="/">Home</a>
        </div>
      )}
    </div>
    </div>
  );
}