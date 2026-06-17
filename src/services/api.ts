import axios from 'axios';

// URL de tu API Serverless en AWS
const API_URL = 'https://x6y3bn8hr5.execute-api.us-east-1.amazonaws.com';

export const api = axios.create({
  baseURL: API_URL,
});


