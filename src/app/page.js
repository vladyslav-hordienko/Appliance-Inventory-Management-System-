"use client";
import { useState } from "react";

//main page and add user/appliance here 
export default function Home() {
        //store attributes for user  
const [user, setUser] =  useState({
  firstName: "", lastName: "", address: "", mobile: "", email: "", eircode: ""
});
//store attributes fpr appliance form 
    const [appliance, setAppliance] = useState({
  applianceType: "", brand: "", modelNumber: "", serialNumber: "", purchaseDate: "", warrantyDate: "", cost: ""
      });

//store  message after user added
const [userMessage, setUserMessage] = useState("");

//store message after appliance added 
    const [applianceMessage, setApplianceMessage] = useState("");
 //store for current user we create
  const [currentUser, setCurrentUser] = useState(null);
//store message for showing appliance info, put false as we can show the info onlt when user succesfuly created - then will turn into true
const [showAppliance, setShowAppliance] = useState(false);
//errors for user
const [userErrors, setUserErrors] = useState({});
// errors for appliance
const [applianceErrors, setApplianceErrors] = useState({});



//adding user to database
const submitUser = async (e) => {
  e.preventDefault();
  
  const newError = {};//creating object for store the errors of submit fileds
  
  // name       [A-Za-z] - letters only, /^ start, + for having more than 1 letter, $ to end 
  if (!user.firstName.match(/^[A-Za-z]+$/)) {
    newError.firstName = "please only letters";//if input does not match with patter - save the error to error object 
  }
    
// surname check     [A-Za-z] - letters only, /^ start, + for having more than 1 letter, $ to end 
  if (!user.lastName.match(/^[A-Za-z]+$/)) {
    newError.lastName = "please only letters";
  }
  
  //addres to not be empty 
  if (!user.address.trim()) {
    newError.address = "Enter address";
  }
  
  //mobile numb         /^\ start of line, d{10} any digit 10 times, $ to end
  if (!user.mobile.match(/^\d{10}$/)) {
    newError.mobile = "10 digits only";
  }
  
  // email addr check
  if (!user.email.match(/@/)) {// just to hae @ sign in line
    newError.email = "please have @";
  }
  
  //eircode check        /^D\ - start with D, d{2} -  2 digits, \ for space, d{4} - 4 digits, $ end line
  if (!user.eircode.match(/^D\d{2} \d{4}$/)) {
    newError.eircode = "Use D12 1234";
  }
  
  //if any errors exist in error objwct for any input - return and ask to input again 
  if (Object.keys(newError).length > 0) {
      setUserErrors(newError);
    return;
  }
  
  setUserErrors({});//clean error after correct reinput
  
  const res = await fetch("/api/add", {//calling method from api to insert the values
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  
  const data = await res.json();//receive data 
  
  if (res.ok) {
    setUserMessage("user created");
    setCurrentUser({ ...user, id: data.userId });//get the user id from object to set for Appliance ading
    setShowAppliance(true);//after succesfullt insrted user - make the appliance fprm true for adding
    setUser({ firstName: "", lastName: "", address: "", mobile: "", email: "", eircode: "" });//than making poles for user empty
  } else {
    setUserMessage("error for user");
  }
};



//submit appliance info
const submitAppliance = async (e) => {
e.preventDefault();

const newError1 = {}; 

//check appliance type
if (!appliance.applianceType) {
  newError1.applianceType = "Select type";
}

//check brand
if (!appliance.brand.trim()) {
  newError1.brand = "Enter brand please";
}

// model number - d{3} - 3 digits, - for dash, d{4} - 4 digits
if (!appliance.modelNumber.match(/^\d{3}-\d{3}-\d{4}$/)) {
  newError1.modelNumber = "Use 123-456-7890";
}

// serial number check - d{4} - 4 digits, - for dash, $ - end the line
if (!appliance.serialNumber.match(/^\d{4}-\d{4}-\d{4}$/)) {
  newError1.serialNumber = "Use 4944-4404-3303";
}

// purchase date
if (!appliance.purchaseDate) {
  newError1.purchaseDate = "Pick purchase date";
}

// warranty date
if (!appliance.warrantyDate) {
  newError1.warrantyDate = "Pick warranty date";
}

// check that warranty date done after purchase
if (appliance.purchaseDate && appliance.warrantyDate) {
  if (new Date(appliance.warrantyDate) <= new Date(appliance.purchaseDate)) {
    newError1.warrantyDate = "Warranty after purchase";
  }
}

// if any errors exist in error object for any input - return and ask to input again
if (Object.keys(newError1).length > 0) {
  setApplianceErrors(newError1);  
  return;
}

setApplianceErrors({});//clean errors for appliance after succes input 

//call api to add (giving also userid for it)
const res = await fetch("/api/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
        ...appliance,
    userId: currentUser?.id
  }),
});

if (res.ok) {
  setApplianceMessage("New appliance added successfully");
  setAppliance({
    applianceType: "", brand: "", modelNumber: "", serialNumber: "",  purchaseDate: "", warrantyDate: "", cost: ""
  });//male clear fields for appliance input 
      setApplianceErrors({}); //clean errors
} else {
  setApplianceMessage("error adding appliance");
}
};



//UI part
return (
<div style={{  height: "200%", background: "#2c2c2c" }}>
  <div style={{ maxWidth: "470px", margin: "50px auto", padding: "20px" }}>
    <h1>Household Appliance Inventory</h1>
 {/* navigation bar to other pages at top */}
    <div style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
      <a href="/">Home</a>
      <a href="/search">Search</a>
      <a href="/update">Update</a>
      <a href="/delete">Delete</a>
    </div>

    {/*user add form */}
   <form onSubmit={submitUser}>
  <h2>Add User</h2>
  
  <input 
    type="text" 
    placeholder="First Name" //helper text for user
    value={user.firstName} //show current first name value
    onChange={e => setUser({...user, firstName: e.target.value})} //update first name in state when user typeв шт 
    required //making pole reqiired to input something, no emppty
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/* show error if first name format is wrong */}
  {userErrors.firstName && <span style={{color:"red"}}>{userErrors.firstName}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Last Name" //helper text for user
    value={user.lastName} //show current last name value
    onChange={e => setUser({...user, lastName: e.target.value})} //update last name in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/* show error if last name format is wrong */}
  {userErrors.lastName && <span style={{color:"red"}}>{userErrors.lastName}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Address" //helper text for user
    value={user.address} //show current address value
    onChange={e => setUser({...user, address: e.target.value})} //update address in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/* show error if address is empty*/}
  {userErrors.address && <span style={{color:"red"}}>{userErrors.address}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Mobile (10 digits)" //helper text with format example
    value={user.mobile} //show current mobile value
    onChange={e => setUser({...user, mobile: e.target.value})} //update mobile in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/* /show error if mobile format is wrong */}
  {userErrors.mobile && <span style={{color:"red"}}>{userErrors.mobile}</span>}<br/> 
  
  <input 
    type="email" 
    placeholder="Email" //helper text for user
    value={user.email} //show current email value
    onChange={e => setUser({...user, email: e.target.value})} //update email in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/* show error if email has no @ */}
  {userErrors.email && <span style={{color:"red"}}>{userErrors.email}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Eircode (D12 1234)" //helper text with format example
    value={user.eircode} //show current eircode value
    onChange={e => setUser({...user, eircode: e.target.value})} //update eircode in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "10px" }} 
  /><br/> {/*show error if eircode format is wrong*/}
  {userErrors.eircode && <span style={{color:"red"}}>{userErrors.eircode}</span>}<br/> 

  {/* submit user button*/}
  <button type="submit">Submit User</button>
</form>


    {/* user message showed after success adding */}
    {userMessage && (
      <div style={{ marginTop: "20px", padding: "10px", background: "#0c31a2", color: "white" }}>
        {userMessage}
      </div>
    )}


    {/* appliance add form */}
    {showAppliance && ( //show appliance form only after user is created
<form onSubmit={submitAppliance} style={{ marginTop: "26px" }}>
  <h2>Add Appliance</h2>
  
  <input 
    type="text" 
    placeholder="Appliance Type" //helper text for user
    value={appliance.applianceType} //show current appliance type value
    onChange={e => setAppliance({...appliance, applianceType: e.target.value})} //update appliance type in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/> {/* show error if appliance type is empty*/}
  {applianceErrors.applianceType && <span style={{color:"red"}}>{applianceErrors.applianceType}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Brand" //helper text for user
    value={appliance.brand} //show current brand value
    onChange={e => setAppliance({...appliance, brand: e.target.value})} //update brand in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/>{/* show error if appliance type is empty*/}
  {applianceErrors.brand && <span style={{color:"red"}}>{applianceErrors.brand}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Model Number (000-000-0000)" //helper with format ex
    value={appliance.modelNumber} //show current model number value
    onChange={e => setAppliance({...appliance, modelNumber: e.target.value})} //update model number in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/>{/* show error if appliance type is empty*/}
  {applianceErrors.modelNumber && <span style={{color:"red"}}>{applianceErrors.modelNumber}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Serial Number (0000-0000-00000)" //helper  with format ex
    value={appliance.serialNumber} //show current serial number value
    onChange={e => setAppliance({...appliance, serialNumber: e.target.value})} //update serial number in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/>{/* shwing error if serial number format is wrong*/}
  {applianceErrors.serialNumber && <span style={{color:"red"}}>{applianceErrors.serialNumber}</span>}<br/> 
  
  <input 
    type="date" 
    value={appliance.purchaseDate} //show current purchase date value
    onChange={e => setAppliance({...appliance, purchaseDate: e.target.value})} //update purchase date in state when user picks date
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/>{/* error if purchase date is empty*/}
  {applianceErrors.purchaseDate && <span style={{color:"red"}}>{applianceErrors.purchaseDate}</span>}<br/> 
  
  <input 
    type="date" 
    value={appliance.warrantyDate} //show current warranty date value
    onChange={e => setAppliance({...appliance, warrantyDate: e.target.value})} //update warranty date in state when user picks date
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }} 
  /><br/>{/* displa error if warranty date is empty or before purchase date*/}
  {applianceErrors.warrantyDate && <span style={{color:"red"}}>{applianceErrors.warrantyDate}</span>}<br/> 
  
  <input 
    type="text" 
    placeholder="Cost (200)" //helper with ex
    value={appliance.cost} //show current cost value
    onChange={e => setAppliance({...appliance, cost: e.target.value})} //update cost in state when user types
    required 
    style={{ width: "100%", padding: "10px", marginBottom: "30px" }} 
  /><br/>
  
  <button type="submit">Add Appliance</button>
</form>
)}

    {/* appliance succes message */}
    {applianceMessage && (
      <div style={{ marginTop: "21px", padding: "15px", background: "#1a14c887" }}>
        {applianceMessage} <a href="/">Home</a>
      </div>
    )}
  </div>
  </div>
);
}