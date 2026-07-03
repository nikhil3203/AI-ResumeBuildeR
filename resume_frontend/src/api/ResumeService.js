import axios from "axios";

export const baseURLL = "http://localhost:8082";

export const axiosInstance = axios.create({
  baseURL: baseURLL,
  timeout: 300000, // 5 minutes timeout for AI model response
});

export const generateResume = async (description) => {
  const response = await axiosInstance.post("/api/v1/resume/generate", {
    userDescription: description,
  });

  return response.data;
};
