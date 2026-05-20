import { LoginRequestBody } from "./api.type";
import fetcherApi from "./fetcher";

export const loginApi = async (payload: LoginRequestBody) => {
  try {
    const response = await fetcherApi.post("/api/v1/login", payload);
    return response.data;
  } catch (error) {
    alert("Loi roi");
  }
};
