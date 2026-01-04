import axios from "axios";

const instance = axios.create({
  baseURL: "https://carrental-server.greatstack.in",
});

// instance.interceptors.request.use((config) => {
//   console.log(config, "config request");
//   return config;
// });

// instance.interceptors.response.use((config) => {
//   if (config.status === 401) {
//     console.log("unAuthorize");
//   }
//   return config;
// });

export default instance;
