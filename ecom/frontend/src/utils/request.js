const API_DOMAIN = "http://127.0.0.1:5000/";

//[GET]
export const get = async (path) => {
  const response = await fetch(API_DOMAIN + path, {
    methods: "GET",
    credentials: "include", // <== bắt buộc để gửi cookie session
  });
  const result = await response.json();
  return result;
};

//[POST]
export const post = async (path, options) => {
  const response = await fetch(API_DOMAIN + path, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(options),
  });
  const result = response.json();
  return result;
};

//[PATCH]
export const patch = async (path, options) => {
  const response = await fetch(API_DOMAIN + path, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(options),
  });
  const result = response.json();
  return result;
};

//[DELETE]
export const del = async (path) => {
  const response = await fetch(API_DOMAIN + path, {
    method: "DELETE",
  });
  const result = response.json();
  return result;
};
