import axios from "./axios";

export const getDashboard = async () => {
  const token = localStorage.getItem("token");

  const res = await axios.get("/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
