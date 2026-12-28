    "use client";
    import { useState } from "react";

    export default function UpdatePage() {
    //store serial number input by user to find appliance for upate
    const [serial, setSerial] = useState("");
    //store appliance data from api search point for udating then 
    const [appliance, setAppliance] = useState(null);//put null until found
    //store user data from api
    const [user, setUser] = useState(null);//put null until found
    //store mesage after update
    const [message, setMessage] = useState("");
    //show or hide form to update 
    const [showForm, setShowForm] = useState(false);//initially false until appliance infp found
    //store errors for appliance fields
    const [errors, setErrors] = useState({});
    //store errors for user fields
    const [userErrors, setUserErrors] = useState({});

    //search appliance by serial num
    const searchAppliance = async () => {
    //heck serial number format
    if (!serial.match(/^\d{4}-\d{4}-\d{4}$/)) {
    alert("Please follow format: 0000-0000-0000");
    return;
    }

    const res = await fetch(`/api/search?serial=${serial}`);//call api point with serial input to get data 

    if (res.ok) {//if everything succefull 
    const data = await res.json();
    console.log("received data", data);

    //creating formatted data to split part from date fields
    const formattedData = {//for apliance
    ...data, //copying from data object to fomatted data to change abit purchase date and waranty date     
    PurchaseDate: data.PurchaseDate ? data.PurchaseDate.split('T')[0] : "",  
    WarrantyExpirationDate: data.WarrantyExpirationDate ? data.WarrantyExpirationDate.split('T')[0] : "",
    };

    //extract user data for user
    const userData = {
    userId: data.UserID,
    firstName: data.FirstName,
    lastName: data.LastName,
    address: data.Address,
    mobile: data.Mobile,
    email: data.Email,
    eircode: data.Eircode
    };

    setAppliance(formattedData);//put the data received into the fields of input 
    setUser(userData);//put user data
    setShowForm(true);//switch to true so user can see a fields 
    setMessage("");
    setErrors({});
    setUserErrors({});
    } else {
    setMessage("no appliance found");//show if no appliance data found 
    setAppliance(null);//and nothing to set in flieds 
    setUser(null);
    setShowForm(false);//form closed from user to change 
    }
    };

    //update appliance with validation
    const updateAppliance = async (e) => {
    e.preventDefault();

    const newErrors = {};//coolecting the errors of input fieds

    // [A-Za-z]- letters only, /^ start, + for more than 1, $ end
    if (!appliance.ApplianceType.match(/^[A-Za-z]+$/)) {
    newErrors.ApplianceType = "Only letters";
    }
    //brand
    if (!appliance.Brand.trim()) {
    newErrors.Brand = "Enter brand";
    }

    // /^ start, d{3}- 3 digits,  - dash, d{4} 4 digits, $ end
    if (!appliance.ModelNumber.match(/^\d{3}-\d{3}-\d{4}$/)) {
    newErrors.ModelNumber = "Use 123-456-7890";
    }

    //purchase date cannot be empty
    if (!appliance.PurchaseDate) {
    newErrors.PurchaseDate = "Pick date";
    }

    //warranty date can not be empty
    if (!appliance.WarrantyExpirationDate) {
    newErrors.WarrantyExpirationDate = "Pick date";
    }

    // check warranty after purchase
    if (appliance.PurchaseDate && appliance.WarrantyExpirationDate) {
    if (new Date(appliance.WarrantyExpirationDate) <= new Date(appliance.PurchaseDate)) {
    newErrors.WarrantyExpirationDate = "Warranty after purchase";
    }
    }

    // if errors exist - display message 
    if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
    }

    setErrors({});//clean all errors in object after correction 

    const res = await fetch("/api/update", {//calling api to update the values 
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
    serialNumber: serial,
    applianceType: appliance.ApplianceType,
    brand: appliance.Brand,
    modelNumber: appliance.ModelNumber,
    purchaseDate: appliance.PurchaseDate,
    warrantyDate: appliance.WarrantyExpirationDate,
    Cost: appliance.Cost
    }),
    });

    if (res.ok) {
    setMessage("Appliance has been updated");//if success
    } else {
    setMessage("error updating appliance");//if not 
    }
    };

    //update user with validation
    const updateUser = async (e) => {
    e.preventDefault();

    const newUserErrors = {};

    ///^[A-Za-z]+$/ - letters only, /^ start, + for more than 1, $ end
    if (!user.firstName.match(/^[A-Za-z]+$/)) {
    newUserErrors.firstName = "Only letters";
    }

    // /^[A-Za-z]+$/ - letters only, /^ start, + for more than 1, $ end
    if (!user.lastName.match(/^[A-Za-z]+$/)) {
    newUserErrors.lastName = "Only letters";
    }

    //address cannot be empty
    if (!user.address.trim()) {
    newUserErrors.address = "Enter address";
    }

    // /^ start,  d{10} - 10 digits, $ end
    if (!user.mobile.match(/^\d{10}$/)) {
    newUserErrors.mobile = "10 digits only";
    }

    // /@/ - must contain @ symbol
    if (!user.email.match(/@/)) {
    newUserErrors.email = "Must have @";
    }

    // /^ start, D- lettter ,\d{2} - 2 digits,  \d{4 -4 digits, $ end
    if (!user.eircode.match(/^D\d{2} \d{4}$/)) {
    newUserErrors.eircode = "Use D12 1234";
    }

    if (Object.keys(newUserErrors).length > 0) {
    setUserErrors(newUserErrors);
    return;
    }

    setUserErrors({});

//when call api point to update - insert the valies of fileds as parametrs to db
    const res = await fetch("/api/update/user", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
    userId: user.userId,
    firstName: user.firstName,
    lastName: user.lastName,
    address: user.address,
    mobile: user.mobile,
    email: user.email,
    eircode: user.eircode
    }),
    });

    if (res.ok) {
    setMessage("User has been updated");//if good 
    } else {
    setMessage("error updating user");//if no
    }
    };


    //Ui part 
    return (
    <div style={{ height: "200%", background: "#2c2c2c" }}>
    <div style={{ maxWidth: "500px", margin: "55px auto", padding: "20px" }}>
    <h1>Update Appliance & User</h1>

    {/*navigation bar to other pages at a top */}
    <div style={{ display: "flex", gap: "20px", marginBottom: "25px" }}>
    <a href="/">Home</a>
    <a href="/search">Search</a>
    <a href="/update">Update</a>
    <a href="/delete">Delete</a>
    </div>

    {!showForm && (
    <>
    <h2>Enter Serial Number</h2>
    <input 
    type="text" 
    placeholder="Serial Number (0000-0000-0000)" //example of input 
    value={serial} //show the current value
    onChange={e => setSerial(e.target.value)} //put new value to serial hook variable
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    />
    <button onClick={searchAppliance}>Find</button>
    </>
    )}

    {showForm && appliance && user &&(
    <>
    {/* appliance update form */}
    <h2>Update Appliance Details</h2>
    <form onSubmit={updateAppliance}>
    <input 
    type="text" 
    placeholder="Type (letters only)" //helper text
    value={appliance.ApplianceType || ""} //current appliance type
    onChange={e => setAppliance({...appliance, ApplianceType: e.target.value})} //update appliance type in state
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if appliance type format is wrong*/}
    {errors.ApplianceType && <span style={{color:"red"}}>{errors.ApplianceType}</span>}<br/>

    <input 
    type="text" 
    placeholder="Brand" //helper text
    value={appliance.Brand || ""} //current brand value
    onChange={e => setAppliance({...appliance, Brand: e.target.value})} //update brand in state 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if brand is empty*/}
    {errors.Brand && <span style={{color:"red"}}>{errors.Brand}</span>}<br/>

    <input 
    type="text" 
    placeholder="Model (123-456-7890)" //helper text with format example
    value={appliance.ModelNumber || ""} //current model number 
    onChange={e => setAppliance({...appliance, ModelNumber: e.target.value})} //update model number in state
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if model number format is wrong*/}
    {errors.ModelNumber && <span style={{color:"red"}}>{errors.ModelNumber}</span>}<br/>

    <input 
    type="date" 
    value={appliance.PurchaseDate || ""} //current purchase date 
    onChange={e => setAppliance({...appliance, PurchaseDate: e.target.value})} //updat purchase date when user picks new date
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*error if purchase date is empty*/}
    {errors.PurchaseDate && <span style={{color:"red"}}>{errors.PurchaseDate}</span>}<br/>

    <input 
    type="date" 
    value={appliance.WarrantyExpirationDate || ""} //urrent warranty expiration date 
    onChange={e => setAppliance({...appliance, WarrantyExpirationDate: e.target.value})} //update warranty date when user pick actual date
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if warranty date is empty or before purchase date*/}
    {errors.WarrantyExpirationDate && <span style={{color:"red"}}>{errors.WarrantyExpirationDate}</span>}<br/>

    <input 
    type="text" 
    placeholder="Cost" //helper text
    value={appliance.Cost || ""} //current cost value
    onChange={e => setAppliance({...appliance, Cost: e.target.value})} //update cost in state 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>

    <button type="submit">Update Appliance</button>
    </form>

    {/* User Uppdate form*/}
    <h2 style={{ marginTop: "30px" }}>Update User Details</h2>
    <form onSubmit={updateUser}>
    <input 
    type="text" 
    placeholder="First Name (letters only)" //helper text for user
    value={user.firstName || ""} //show current first name value
    onChange={e => setUser({...user, firstName: e.target.value})} //update first name in state when user types
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if name format is wrong*/}
    {userErrors.firstName && <span style={{color:"red"}}>{userErrors.firstName}</span>}<br/>

    <input 
    type="text" 
    placeholder="Last Name (letters only)" //helper text
    value={user.lastName || ""} //show current last name value
    onChange={e => setUser({...user, lastName: e.target.value})} //update last name in state when value typed in 
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if surname  format is wrong*/}
    {userErrors.lastName && <span style={{color:"red"}}>{userErrors.lastName}</span>}<br/>

    <input 
    type="text" 
    placeholder="Address" //helper text
    value={user.address || ""} //urrent address value
    onChange={e => setUser({...user, address: e.target.value})} //update address in state when user types
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if address is empty*/}
    {userErrors.address && <span style={{color:"red"}}>{userErrors.address}</span>}<br/>

    <input 
    type="text" 
    placeholder="Mobile (10 digits)" //helper text with fmaout required
    value={user.mobile || ""} //current mobile value
    onChange={e => setUser({...user, mobile: e.target.value})} //update mobile in state when user typed
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*showinf an error if mobile format is wrong*/}
    {userErrors.mobile && <span style={{color:"red"}}>{userErrors.mobile}</span>}<br/>

    <input 
    type="email" 
    placeholder="Email" //helper text 
    value={user.email || ""} //show current email value
    onChange={e => setUser({...user, email: e.target.value})} //update email in state when user types
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if email has no @*/}
    {userErrors.email && <span style={{color:"red"}}>{userErrors.email}</span>}<br/>

    <input 
    type="text" 
    placeholder="Eircode (D12 1234)" //helper text with formt
    value={user.eircode || ""} //current eircode value
    onChange={e => setUser({...user, eircode: e.target.value})} //update eircode in state when user types
    style={{ width: "100%", padding: "10px", marginBottom: "13px" }}
    /><br/>
    {/*show error if eircode format is wrong*/}
    {userErrors.eircode && <span style={{color:"red"}}>{userErrors.eircode}</span>}<br/>

    <button type="submit">Update User</button>
    </form>
    </>
    )}

    {message && (
    <div style={{ marginTop: "20px" }}>
    {message} <a href="/">Home</a>
    </div>
    )}
    </div>
    </div>
    );
    }