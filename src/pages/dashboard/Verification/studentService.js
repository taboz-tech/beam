import axiosInstance from 'configs/axiosConfig';

export const fetchUnverifiedStudents = async () => {
  try {
    const response = await axiosInstance.get('/students?verified=false');
    return response;
  } catch (error) {
    console.error('Error fetching unverified students:', error);
    throw error;
  }
};

export const fetchSchools = async () => {
  try {
    const response = await axiosInstance.get('/schools');
    return response;
  } catch (error) {
    console.error('Error fetching schools:', error);
    throw error;
  }
};

export const verifyStudent = async (studentId) => {
  try {
    const response = await axiosInstance.patch(`/students/${studentId}/verify`);
    return response.data;
  } catch (error) {
    console.error('Error verifying student:', error);
    throw error;
  }
};