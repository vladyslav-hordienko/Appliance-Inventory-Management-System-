import { NextResponse } from "next/server";
import db from "../../../../lib/db";//import the pool conection 

// protection from xss - remove < > to leave nly charecters and possble scripts wont be run 
function clean(text) {
  if (!text) return "";
  return text.replace(/[<>]/g, "");//idea of using replace for <> i dound here https://stackoverflow.com/questions/23187013/is-there-a-better-way-to-sanitize-input-with-javascript?utm_source
}

export async function POST(req) {
  try {
    const data = await req.json();
    
    //if we have userid - insert appliance record
    if (data.userId) {
      const [appliance] = await db.execute(
        "INSERT INTO Appliance (ApplianceType, Brand, ModelNumber, SerialNumber, PurchaseDate, WarrantyExpirationDate, Cost, UserID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          clean(data.applianceType),   // here calling func clean to remove < > from appliance fileds where we need to write
          clean(data.brand),              
           data.modelNumber,       
           data.serialNumber,      
          data.purchaseDate,              
          data.warrantyDate,             
          data.cost,                      
          data.userId                    
        ]
      );
      return NextResponse.json({ success: true }, { status: 200 });
    }
    
    //if no user - create and return userid 
    const [user] = await db.execute(
      "INSERT INTO User (FirstName, LastName, Address, Mobile, Email, Eircode) VALUES (?, ?, ?, ?, ?, ?)",
      [
        clean(data.firstName),    //here calling func clean to remove < > from user fileds where we need to write
        clean(data.lastName),   
        clean(data.address),    
        data.mobile,   
        clean(data.email),       
        clean(data.eircode)    
      ]
    );
    
    return NextResponse.json({ success: true, userId: user.insertId });
    
  } catch {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}