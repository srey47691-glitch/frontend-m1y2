

// NextRespone, NextRequest

import { NextResponse } from "next/server";

// support with HTTP method (get,post,put,delete)
export  async function GET() {
    //logic will be wrill be written

    const response = await fetch(`${process.env.
        
        DUMMY_API_URL}/products/categories`);
        
    const responeData = await response.json();// convert json to js object

    console.log(responeData);

    return NextResponse.json(responeData);

}
