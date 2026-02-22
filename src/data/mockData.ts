export interface YearlyData {
    year: number;
    ndvi: number;
    yield: number;
}

export interface Region {
    id: string;
    name: string;
    lat: number;
    lng: number;
    ndvi: number;
    yieldPrediction: number;
    pestRisk: 'low' | 'medium' | 'high';
    area: number;
    crop: string;
    lastScan: string;
    yearlyData: YearlyData[];
}

const generateYearlyData = (baseNdvi: number, baseYield: number): YearlyData[] => {
    return [2020, 2021, 2022, 2023, 2024].map(year => ({
        year,
        ndvi: +(baseNdvi * (0.9 + Math.random() * 0.2)).toFixed(2),
        yield: +(baseYield * (0.85 + Math.random() * 0.3)).toFixed(1)
    }));
};

export const regions: Region[] = [
    { id: 'andhra-pradesh', name: 'Andhra Pradesh', lat: 15.9129, lng: 79.7400, ndvi: 0.65, yieldPrediction: 3.2, pestRisk: 'low', area: 162970, crop: 'Rice', lastScan: '2024-02-15', yearlyData: generateYearlyData(0.65, 3.2) },
    { id: 'arunachal-pradesh', name: 'Arunachal Pradesh', lat: 28.2180, lng: 94.7278, ndvi: 0.82, yieldPrediction: 2.1, pestRisk: 'low', area: 83743, crop: 'Maize', lastScan: '2024-02-12', yearlyData: generateYearlyData(0.82, 2.1) },
    { id: 'assam', name: 'Assam', lat: 26.2006, lng: 92.9376, ndvi: 0.78, yieldPrediction: 2.8, pestRisk: 'medium', area: 78438, crop: 'Rice', lastScan: '2024-02-14', yearlyData: generateYearlyData(0.78, 2.8) },
    { id: 'bihar', name: 'Bihar', lat: 25.0961, lng: 85.3131, ndvi: 0.58, yieldPrediction: 3.5, pestRisk: 'high', area: 94163, crop: 'Wheat', lastScan: '2024-02-16', yearlyData: generateYearlyData(0.58, 3.5) },
    { id: 'chhattisgarh', name: 'Chhattisgarh', lat: 21.2787, lng: 81.8661, ndvi: 0.62, yieldPrediction: 2.4, pestRisk: 'low', area: 135191, crop: 'Rice', lastScan: '2024-02-11', yearlyData: generateYearlyData(0.62, 2.4) },
    { id: 'goa', name: 'Goa', lat: 15.2993, lng: 74.1240, ndvi: 0.75, yieldPrediction: 1.8, pestRisk: 'low', area: 3702, crop: 'Rice', lastScan: '2024-02-09', yearlyData: generateYearlyData(0.75, 1.8) },
    { id: 'gujarat', name: 'Gujarat', lat: 22.2587, lng: 71.1924, ndvi: 0.51, yieldPrediction: 2.9, pestRisk: 'medium', area: 196024, crop: 'Cotton', lastScan: '2024-02-17', yearlyData: generateYearlyData(0.51, 2.9) },
    { id: 'haryana', name: 'Haryana', lat: 29.0588, lng: 76.0856, ndvi: 0.69, yieldPrediction: 4.2, pestRisk: 'low', area: 44212, crop: 'Wheat', lastScan: '2024-02-15', yearlyData: generateYearlyData(0.69, 4.2) },
    { id: 'himachal-pradesh', name: 'Himachal Pradesh', lat: 31.1048, lng: 77.1734, ndvi: 0.71, yieldPrediction: 1.5, pestRisk: 'low', area: 55673, crop: 'Maize', lastScan: '2024-02-13', yearlyData: generateYearlyData(0.71, 1.5) },
    { id: 'jharkhand', name: 'Jharkhand', lat: 23.6102, lng: 85.2799, ndvi: 0.55, yieldPrediction: 2.0, pestRisk: 'medium', area: 79714, crop: 'Rice', lastScan: '2024-02-14', yearlyData: generateYearlyData(0.55, 2.0) },
    { id: 'karnataka', name: 'Karnataka', lat: 15.3173, lng: 75.7139, ndvi: 0.63, yieldPrediction: 2.7, pestRisk: 'low', area: 191791, crop: 'Maize', lastScan: '2024-02-16', yearlyData: generateYearlyData(0.63, 2.7) },
    { id: 'kerala', name: 'Kerala', lat: 10.8505, lng: 76.2711, ndvi: 0.81, yieldPrediction: 2.3, pestRisk: 'low', area: 38863, crop: 'Rice', lastScan: '2024-02-10', yearlyData: generateYearlyData(0.81, 2.3) },
    { id: 'madhya-pradesh', name: 'Madhya Pradesh', lat: 22.9734, lng: 78.6569, ndvi: 0.59, yieldPrediction: 3.1, pestRisk: 'medium', area: 308245, crop: 'Soybean', lastScan: '2024-02-18', yearlyData: generateYearlyData(0.59, 3.1) },
    { id: 'maharashtra', name: 'Maharashtra', lat: 19.7515, lng: 75.7139, ndvi: 0.54, yieldPrediction: 2.5, pestRisk: 'high', area: 307713, crop: 'Cotton', lastScan: '2024-02-17', yearlyData: generateYearlyData(0.54, 2.5) },
    { id: 'manipur', name: 'Manipur', lat: 24.6637, lng: 93.9063, ndvi: 0.79, yieldPrediction: 2.4, pestRisk: 'low', area: 22327, crop: 'Rice', lastScan: '2024-02-11', yearlyData: generateYearlyData(0.79, 2.4) },
    { id: 'meghalaya', name: 'Meghalaya', lat: 25.4670, lng: 91.3662, ndvi: 0.83, yieldPrediction: 2.2, pestRisk: 'low', area: 22429, crop: 'Rice', lastScan: '2024-02-12', yearlyData: generateYearlyData(0.83, 2.2) },
    { id: 'mizoram', name: 'Mizoram', lat: 23.1645, lng: 92.9376, ndvi: 0.85, yieldPrediction: 1.9, pestRisk: 'low', area: 21081, crop: 'Rice', lastScan: '2024-02-13', yearlyData: generateYearlyData(0.85, 1.9) },
    { id: 'nagaland', name: 'Nagaland', lat: 26.1584, lng: 94.5624, ndvi: 0.80, yieldPrediction: 2.1, pestRisk: 'low', area: 16579, crop: 'Rice', lastScan: '2024-02-14', yearlyData: generateYearlyData(0.80, 2.1) },
    { id: 'odisha', name: 'Odisha', lat: 20.9517, lng: 85.0985, ndvi: 0.61, yieldPrediction: 2.6, pestRisk: 'medium', area: 155707, crop: 'Rice', lastScan: '2024-02-15', yearlyData: generateYearlyData(0.61, 2.6) },
    { id: 'punjab', name: 'Punjab', lat: 31.1471, lng: 75.3412, ndvi: 0.72, yieldPrediction: 4.8, pestRisk: 'low', area: 50362, crop: 'Wheat', lastScan: '2024-02-10', yearlyData: generateYearlyData(0.72, 4.8) },
    { id: 'rajasthan', name: 'Rajasthan', lat: 27.0238, lng: 74.2179, ndvi: 0.42, yieldPrediction: 2.2, pestRisk: 'medium', area: 342239, crop: 'Bajra', lastScan: '2024-02-17', yearlyData: generateYearlyData(0.42, 2.2) },
    { id: 'sikkim', name: 'Sikkim', lat: 27.5330, lng: 88.5122, ndvi: 0.76, yieldPrediction: 1.6, pestRisk: 'low', area: 7096, crop: 'Maize', lastScan: '2024-02-12', yearlyData: generateYearlyData(0.76, 1.6) },
    { id: 'tamil-nadu', name: 'Tamil Nadu', lat: 11.1271, lng: 78.6569, ndvi: 0.68, yieldPrediction: 3.4, pestRisk: 'low', area: 130058, crop: 'Rice', lastScan: '2024-02-16', yearlyData: generateYearlyData(0.68, 3.4) },
    { id: 'telangana', name: 'Telangana', lat: 18.1124, lng: 79.0193, ndvi: 0.64, yieldPrediction: 3.0, pestRisk: 'medium', area: 112077, crop: 'Rice', lastScan: '2024-02-15', yearlyData: generateYearlyData(0.64, 3.0) },
    { id: 'tripura', name: 'Tripura', lat: 23.9408, lng: 91.9882, ndvi: 0.77, yieldPrediction: 2.4, pestRisk: 'low', area: 10486, crop: 'Rice', lastScan: '2024-02-14', yearlyData: generateYearlyData(0.77, 2.4) },
    { id: 'uttar-pradesh', name: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, ndvi: 0.57, yieldPrediction: 3.8, pestRisk: 'high', area: 240928, crop: 'Wheat', lastScan: '2024-02-18', yearlyData: generateYearlyData(0.57, 3.8) },
    { id: 'uttarakhand', name: 'Uttarakhand', lat: 30.0668, lng: 79.0193, ndvi: 0.70, yieldPrediction: 2.6, pestRisk: 'low', area: 53483, crop: 'Rice', lastScan: '2024-02-13', yearlyData: generateYearlyData(0.70, 2.6) },
    { id: 'west-bengal', name: 'West Bengal', lat: 22.9868, lng: 87.8550, ndvi: 0.66, yieldPrediction: 3.6, pestRisk: 'medium', area: 88752, crop: 'Rice', lastScan: '2024-02-16', yearlyData: generateYearlyData(0.66, 3.6) },
    { id: 'jammu-kashmir', name: 'Jammu & Kashmir', lat: 33.7782, lng: 76.5762, ndvi: 0.67, yieldPrediction: 2.0, pestRisk: 'low', area: 42241, crop: 'Maize', lastScan: '2024-02-12', yearlyData: generateYearlyData(0.67, 2.0) },
    { id: 'ladakh', name: 'Ladakh', lat: 34.1526, lng: 77.5770, ndvi: 0.35, yieldPrediction: 1.2, pestRisk: 'low', area: 59146, crop: 'Barley', lastScan: '2024-02-11', yearlyData: generateYearlyData(0.35, 1.2) },
    { id: 'delhi', name: 'Delhi', lat: 28.7041, lng: 77.1025, ndvi: 0.45, yieldPrediction: 3.0, pestRisk: 'medium', area: 1484, crop: 'Wheat', lastScan: '2024-02-15', yearlyData: generateYearlyData(0.45, 3.0) }
];

export const getNDVIColor = (ndvi: number) => {
    if (ndvi > 0.6) return '#22c55e';
    if (ndvi > 0.4) return '#eab308';
    return '#ef4444';
};

export const getNDVILabel = (ndvi: number) => {
    if (ndvi > 0.6) return 'Healthy';
    if (ndvi > 0.4) return 'Moderate';
    return 'Stressed';
};

export const getPestRiskColor = (risk: string) => {
    switch (risk) {
        case 'low': return '#22c55e';
        case 'medium': return '#eab308';
        case 'high': return '#ef4444';
        default: return '#94a3b8';
    }
};
