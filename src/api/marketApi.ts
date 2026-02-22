import { MarketIndex, Stock } from '../data/marketData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchIndices = async (): Promise<MarketIndex[]> => {
    const response = await fetch(`${API_URL}/indices`);
    if (!response.ok) throw new Error('Failed to fetch indices');
    return response.json();
};

export const fetchStocks = async (type?: string): Promise<Stock[]> => {
    const url = type ? `${API_URL}/stocks?type=${type}` : `${API_URL}/stocks`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch stocks');
    return response.json();
};
