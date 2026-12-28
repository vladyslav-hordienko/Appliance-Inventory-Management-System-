import { NextResponse } from "next/server";
import db from "../../../../lib/db";

export async function PUT(req) {
  try {
    const data = await req.json();
  

    const [serialnumcheck] = await db.execute(
      "SELECT * FROM Appliance WHERE SerialNumber = ?", 
      [(data.serialNumber)]
    );
    
    if (!serialnumcheck.length) {
      return NextResponse.json({ error: "no found" }, { status: 404 });
    }

    // update appliance
    await db.execute(
  `UPDATE Appliance SET  ApplianceType = ?,  Brand = ?,  ModelNumber = ?,  PurchaseDate = ?, WarrantyExpirationDate = ?, Cost = ? WHERE SerialNumber = ?`,
  [ data.applianceType, data.brand,data.modelNumber,data.purchaseDate, data.warrantyDate, data.Cost, data.serialNumber]//parametrs
);
    
    return NextResponse.json({ success: true, message: "appliance has been updated" });//succes message
    
  } catch (error) {
    console.error("Error", error);  
    return NextResponse.json({ error}, { status: 500 }); 
  }
}