import { NextResponse } from "next/server";
import  db  from "../../../../lib/db";
//search fpr appliance
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const serial = searchParams.get("serial");//get serial number from user input and use it parametrs for query

    //getting apliance info by using join with user id 
    const [appliance] = await db.execute(
      `SELECT a.*, u.FirstName, u.LastName, u.Address, u.Mobile, u.Email, u.Eircode FROM Appliance a  JOIN User u ON a.UserID = u.UserID    WHERE a.SerialNumber = ?`,
      [serial]
    );

    if (!appliance.length) {//check if nothing found in json object after sql query
      return NextResponse.json({ error: "no found" }, { status: 404 });
    }

    return NextResponse.json(appliance[0]);//but if found - return
  } catch {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}