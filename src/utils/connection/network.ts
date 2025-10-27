import axios from "axios";

axios.interceptors.response.use(undefined, async (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem("token");
    window.location.reload();
    return axios(error.config);
  }

  throw error;
});

const baseURL: string = import.meta.env.VITE_API_URL || "";

const sanitizeObject = (obj?: Record<string, any>) => {
  if (!obj) return undefined;
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) => value !== undefined && value !== ""
    )
  );
};

interface RequestOptions {
  endPoint: string;
  params?: string | number;
  token?: string | null;
  query?: Record<string, string | number | boolean | bigint | undefined>;
  body?: Record<string, string | number | boolean | bigint> | FormData;
}
const getRequest = async ({ query, params, endPoint }: RequestOptions) => {
  const token = localStorage.getItem("token");
  const {
    data: { data },
  } = await axios.get(`${baseURL}/${endPoint}${params ? `/${params}` : ""}`, {
    params: sanitizeObject(query),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};

const postRequest = async ({
  body,
  query,
  params,
  endPoint,
}: RequestOptions) => {
  const token = localStorage.getItem("token");
  const isFormData = body instanceof FormData;

  const { data } = await axios.post(
    `${baseURL}/${endPoint}${params ? `/${params}` : ""}`,
    body,
    {
      params: query,
      headers: {
        "Content-Type": isFormData ? "multipart/form-data" : "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return data;
};

const putRequest = async ({
  body,
  query,
  params,
  endPoint,
}: RequestOptions) => {
  const token = localStorage.getItem("token");
  const isFormData = body instanceof FormData;

  if (body instanceof FormData) {
    body?.append("_method", "PUT");
  } else {
    body = { ...body, _method: "PUT" };
  }

  const { data } = await axios.post(
    `${baseURL}/${endPoint}${params ? `/${params}` : ""}`,
    body,
    {
      params: query,
      headers: {
        "Content-Type": isFormData ? "multipart/form-data" : "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return data;
};

const delRequest = async ({ query, params, endPoint }: RequestOptions) => {
  const token = localStorage.getItem("token");
  return await axios.delete(
    `${baseURL}/${endPoint}${params ? `/${params}` : ""}`,
    {
      params: query,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export { delRequest, getRequest, postRequest, putRequest };
