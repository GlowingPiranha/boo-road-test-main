import axios from "axios";

const API_URL = "http://localhost:3001/api";

// participants
export const getParticipants = async () => {
  const res = await axios.get(`${API_URL}/participants`);
  return res.data;
};

export const addParticipants = async (participant) => {
  const res = await axios.post(`${API_URL}/participants`, participant);
  return res.data;
};


// trips
export const getTrips = async () => {
  const res = await axios.get(`${API_URL}/trips`);
  return res.data;
};

export const getTripById = async (id) => {
  const res = await axios.get(`${API_URL}/trips/${id}`);
  return res.data;
};


// contact
export const sendContactMessage = async (formData) => {
  const res = await axios.post(`${API_URL}/contact`, formData);
  return res.data;
};