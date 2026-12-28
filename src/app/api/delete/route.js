import { NextResponse } from "next/server";
import db from "../../../../lib/db";

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const serial = searchParams.get("serial");

  try {
    
    const [result] = await db.execute("DELETE FROM Appliance WHERE SerialNumber = ?", [serial]);//looking for ser number with parametr

     if (result.affectedRows === 0) {//if noothig was deleted, so no affected rows in table after query - display message
      return NextResponse.json({ error: "No matching appliance found" }, { status: 404 });
    }
    

    return NextResponse.json({ success: true });
    
  } catch (error) {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}