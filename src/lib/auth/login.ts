// import { serialize } from "cookie";
import { NextResponse } from "next/server";

export async function login(email: string, password: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password }),
  });

  const data = await res.json();

  if (res.status == 207) {
    return NextResponse.json({ error: data.message }, { status: 207 });
  } else {
    const token = data.access_token;
    const response = NextResponse.json({ success: true });
    document.cookie = `accessToken=${token}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
    return response;
  }
}
