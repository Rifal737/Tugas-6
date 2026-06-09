import { useState, useEffect } from 'react';
import axios from 'axios';
/**
* Custom Hook untuk fetching data dengan Axios
* @param {string} url - URL API yang akan diambil
* @param {object} options - Opsi tambahan untuk axios
* @returns {object} { data, loading, error, refetch }
*/
const useAxios = (url, options = {}) => {
 const [data, setData] = useState(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const fetchData = async () => {
 try {
 setLoading(true);
 setError(null);
 const response = await axios.get(url, options);
 setData(response.data);
 } catch (err) {
 setError(err.response?.data?.message || err.message || 'Terjadi kesalahan');
 } finally {
 setLoading(false);
 }
 };
 useEffect(() => {
 fetchData();
 }, [url]);
 return { data, loading, error, refetch: fetchData };
};
export default useAxios;
