
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';
export const fetchTasks = async () => {
  try {
    const { data } = await axios.get(API_URL);
    return data;
  } catch (error) {
    if (error.response) {
      console.log('Server Error:', error.response.status);
    } else if (error.request) {
      console.log('Network Error');
    }
    throw error;
  }
};
