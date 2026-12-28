import { NextResponse } from "next/server";
import db from "../../../../../lib/db";

// protection from xss - as we remove < > to leave only characters
function clean(text) {
  if (!text) return "";
  return text.replace(/[<>]/g, "");//idea of using replace for <> i dound here https://stackoverflow.com/questions/23187013/is-there-a-better-way-to-sanitize-input-with-javascript?utm_source
}

export async function PUT(req) {
  try {
    const data = await req.json();

       //check if user exists
    const [userCheck] = await db.execute("SELECT * FROM User WHERE UserID = ?", [data.userId]);
    if (!userCheck.length) {
      return NextResponse.json({ error: "user not found" }, { status: 404 });
    }

    //update user info
    await db.execute(
      `UPDATE User SET FirstName = ?, LastName = ?, Address = ?, Mobile = ?,Email = ?, Eircode = ? WHERE UserID = ?`,
      [
        clean(data.firstName),//aply sanitization for inputs in parametrs 
        clean(data.lastName),
        clean(data.address),
        (data.mobile),
        clean(data.email),
        clean(data.eircode),
        data.userId
      ]
    );

       return NextResponse.json({ success: true, message: "User has been updated" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}