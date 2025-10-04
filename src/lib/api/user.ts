import { apiRequest } from "./client";

export async function getUserData() {
  return apiRequest("/user");
}
