import axios from 'axios';
import type { Tax } from '../types/tax';
import type { Country } from '../types/country';

const API_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io/taxes';
const COUNTRIES_API_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io/countries';

const axiosInstance = axios.create({
  timeout: 10000,
});

export const taxApi = {
  async getTaxes(): Promise<Tax[]> {
    const response = await axiosInstance.get<Tax[]>(API_URL);
    return response.data;
  },

  async getTaxById(id: string): Promise<Tax> {
    const response = await axiosInstance.get<Tax>(`${API_URL}/${id}`);
    return response.data;
  },

  async updateTax(id: string, tax: Partial<Tax>): Promise<Tax> {
    const response = await axiosInstance.put<Tax>(`${API_URL}/${id}`, tax);
    return response.data;
  },

  async getCountries(): Promise<Country[]> {
    const response = await axiosInstance.get<Country[]>(COUNTRIES_API_URL);
    return response.data;
  },
};
