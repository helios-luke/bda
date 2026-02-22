export interface StateDescription {
    agriGDP: string;
    agricultural: string;
    ndviAnalysis: string;
    geographic: string;
    climate: string;
    soilType: string;
    keyDistricts: string[];
}

export const stateDescriptions: Record<string, StateDescription> = {
    'andhra-pradesh': {
        agriGDP: '26%',
        agricultural: 'Major producer of rice, tobacco, and chilies.',
        ndviAnalysis: 'Consistent high NDVI in the Godavari and Krishna delta regions.',
        geographic: 'Coastal plains with fertile deltaic soils.',
        climate: 'Tropical',
        soilType: 'Red, Black, and Alluvial',
        keyDistricts: ['Guntur', 'Godaveri', 'Krishna']
    },
    'arunachal-pradesh': {
        agriGDP: '30%',
        agricultural: 'Shifting cultivation focused on rice, maize, and millet.',
        ndviAnalysis: 'Extremely high forest cover contributing to high NDVI values.',
        geographic: 'High mountain ranges and deep river valleys.',
        climate: 'Alpine to Subtropical',
        soilType: 'Forest soils',
        keyDistricts: ['Papum Pare', 'West Kameng', 'Tawang']
    },
    'assam': {
        agriGDP: '28%',
        agricultural: 'Famous for tea, rice, and jute production.',
        ndviAnalysis: 'High vegetation density with seasonal flood impacts on NDVI.',
        geographic: 'Brahmaputra valley with rich alluvial deposits.',
        climate: 'Tropical Monsoon',
        soilType: 'Alluvial',
        keyDistricts: ['Jorhat', 'Dibrugarh', 'Nagaon']
    },
    'bihar': {
        agriGDP: '20%',
        agricultural: 'Intensive cultivation of rice, wheat, and pulses.',
        ndviAnalysis: 'High variability in NDVI due to annual flooding cycles.',
        geographic: 'Gangetic plains with very deep fertile soil.',
        climate: 'Subtropical',
        soilType: 'Alluvial',
        keyDistricts: ['Patna', 'Muzaffarpur', 'Gaya']
    },
    'chhattisgarh': {
        agriGDP: '18%',
        agricultural: 'The "Rice Bowl of India", specializing in numerous rice varieties.',
        ndviAnalysis: 'Stable NDVI in central plains, high in southern forested areas.',
        geographic: 'Central plateau with Mahanadi river basin.',
        climate: 'Tropical',
        soilType: 'Red and Yellow',
        keyDistricts: ['Raipur', 'Bilaspur', 'Bastar']
    },
    'goa': {
        agriGDP: '15%',
        agricultural: 'Focus on cashews, coconuts, and rice.',
        ndviAnalysis: 'High NDVI sustained by heavy monsoon rainfall.',
        geographic: 'Coastal hilly terrain with laterite soils.',
        climate: 'Tropical Maritime',
        soilType: 'Laterite',
        keyDistricts: ['North Goa', 'South Goa']
    },
    'gujarat': {
        agriGDP: '12%',
        agricultural: 'Leading producer of cotton, groundnut, and dairy.',
        ndviAnalysis: 'Lower average NDVI in arid regions, high in irrigated canal areas.',
        geographic: 'Varied from salt marshes to fertile plains.',
        climate: 'Arid to Semi-arid',
        soilType: 'Black and Alluvial',
        keyDistricts: ['Ahmedabad', 'Rajkot', 'Surat']
    },
    'haryana': {
        agriGDP: '18%',
        agricultural: 'Key contributor to wheat and rice central pools.',
        ndviAnalysis: 'Very high NDVI during Rabi season due to intensive irrigation.',
        geographic: 'Flat plains with Yamuna and Ghaggar rivers.',
        climate: 'Semi-arid',
        soilType: 'Alluvial',
        keyDistricts: ['Karnal', 'Kurukshetra', 'Hisar']
    },
    'himachal-pradesh': {
        agriGDP: '14%',
        agricultural: 'Apple-led economy with focus on off-season vegetables.',
        ndviAnalysis: 'Significant seasonal variation between valley and high peaks.',
        geographic: 'Himalayan foothills and mountain ranges.',
        climate: 'Montane',
        soilType: 'Mountain soils',
        keyDistricts: ['Shimla', 'Kangra', 'Kullu']
    },
    'jharkhand': {
        agriGDP: '13%',
        agricultural: 'Rain-fed agriculture focusing on rice and pulses.',
        ndviAnalysis: 'Strong correlation between rainfall and NDVI peaks.',
        geographic: 'Chota Nagpur plateau with rocky terrain.',
        climate: 'Subtropical',
        soilType: 'Red soil',
        keyDistricts: ['Ranchi', 'Hazaribagh', 'Dumka']
    },
    'karnataka': {
        agriGDP: '15%',
        agricultural: 'Largest producer of coffee, ragi, and sunflowers.',
        ndviAnalysis: 'High NDVI in Western Ghats, moderate in the Deccan plateau.',
        geographic: 'Coastal plains and high basaltic plateaus.',
        climate: 'Tropical',
        soilType: 'Red and Black',
        keyDistricts: ['Mysuru', 'Belagavi', 'Ballari']
    },
    'kerala': {
        agriGDP: '11%',
        agricultural: 'Plantation crops: rubber, pepper, and coconut.',
        ndviAnalysis: 'Consistently high NDVI throughout the year.',
        geographic: 'Narrow coastal strip with Western Ghats backdrop.',
        climate: 'Tropical Wet',
        soilType: 'Laterite and Alluvial',
        keyDistricts: ['Idukki', 'Wayanad', 'Palakkad']
    },
    'madhya-pradesh': {
        agriGDP: '24%',
        agricultural: 'Highest producer of pulses and soybean.',
        ndviAnalysis: 'Large-scale NDVI monitoring of soybean fields.',
        geographic: 'Central heartland with Malwa plateau.',
        climate: 'Tropical',
        soilType: 'Black and Red-Yellow',
        keyDistricts: ['Indore', 'Bhopal', 'Ujjain']
    },
    'maharashtra': {
        agriGDP: '13%',
        agricultural: 'Leading producer of sugarcane, cotton, and onions.',
        ndviAnalysis: 'High moisture stress indicated in Marathwada and Vidarbha.',
        geographic: 'Dominated by the vast Deccan plateau.',
        climate: 'Tropical',
        soilType: 'Regur (Black)',
        keyDistricts: ['Pune', 'Nashik', 'Nagpur']
    },
    'manipur': {
        agriGDP: '22%',
        agricultural: 'Rice and horticulture focused terrace farming.',
        ndviAnalysis: 'Vibrant vegetation in the central valley and hills.',
        geographic: 'Central valley surrounded by blue mountains.',
        climate: 'Subtropical',
        soilType: 'Red and Laterite',
        keyDistricts: ['Imphal East', 'Churachandpur', 'Thoubal']
    },
    'meghalaya': {
        agriGDP: '19%',
        agricultural: 'Horticulture, spices, and organic produce.',
        ndviAnalysis: 'Deep green canopy in the wettest region on earth.',
        geographic: 'Shillong plateau with rolling hills.',
        climate: 'Mesothermal High',
        soilType: 'Forest soils',
        keyDistricts: ['East Khasi Hills', 'West Garo Hills', 'Jaintia Hills']
    },
    'mizoram': {
        agriGDP: '21%',
        agricultural: 'High intensity jhum cultivation transitioning to orchards.',
        ndviAnalysis: 'Rugged terrain with dense forest NDVI signatures.',
        geographic: 'Parallel ridges of north-south hills.',
        climate: 'Subtropical',
        soilType: 'Forest soils',
        keyDistricts: ['Aizawl', 'Lunglei', 'Saiha']
    },
    'nagaland': {
        agriGDP: '23%',
        agricultural: 'Organic farming in the Naga hills.',
        ndviAnalysis: 'Traditional shifting cultivation patterns visible in infra-red.',
        geographic: 'Predominantly mountainous state.',
        climate: 'Subtropical',
        soilType: 'Laterite',
        keyDistricts: ['Kohima', 'Dimapur', 'Mokokchung']
    },
    'odisha': {
        agriGDP: '19%',
        agricultural: 'Rice, oilseeds, and pulses in coastal belts.',
        ndviAnalysis: 'Coastal NDVI affected by tropical cyclone seasons.',
        geographic: 'Plains of Mahanadi and hilly inland regions.',
        climate: 'Tropical',
        soilType: 'Red and Alluvial',
        keyDistricts: ['Bhubaneswar', 'Cuttack', 'Sambalpur']
    },
    'punjab': {
        agriGDP: '25%',
        agricultural: 'Granary of India; intensive wheat-rice rotation.',
        ndviAnalysis: 'World-leading NDVI peaks during the peak growing season.',
        geographic: 'Highly irrigated fertile alluvial plains.',
        climate: 'Semi-arid to Subtropical',
        soilType: 'Alluvial',
        keyDistricts: ['Ludhiana', 'Amritsar', 'Patiala']
    },
    'rajasthan': {
        agriGDP: '27%',
        agricultural: 'Highest producer of mustard and bajra.',
        ndviAnalysis: 'Sparse vegetation signature in the Thar desert.',
        geographic: 'Arid desert in the west to Aravalli hills in east.',
        climate: 'Hot Arid',
        soilType: 'Desert and Alluvial',
        keyDistricts: ['Jaipur', 'Jodhpur', 'Bikaner']
    },
    'sikkim': {
        agriGDP: '16%',
        agricultural: 'World\'s first 100% organic state; large cardamom.',
        ndviAnalysis: 'Steep altitudinal gradients in NDVI signals.',
        geographic: 'Mountainous terrain with Kanchenjunga peaks.',
        climate: 'Alpine',
        soilType: 'Mountain soils',
        keyDistricts: ['Gangtok', 'Namchi', 'Geyzing']
    },
    'tamil-nadu': {
        agriGDP: '13%',
        agricultural: 'Major producer of rice, bananas, and coconut.',
        ndviAnalysis: 'Winter rainfall from North-east monsoon boosts NDVI.',
        geographic: 'Coastal plains and southern hill ranges.',
        climate: 'Tropical',
        soilType: 'Red and Black',
        keyDistricts: ['Thanjavur', 'Coimbatore', 'Madurai']
    },
    'telangana': {
        agriGDP: '18%',
        agricultural: 'Fastest growing precision farming of cotton and rice.',
        ndviAnalysis: 'Expanding NDVI due to new irrigation projects.',
        geographic: 'Deccan plateau with Godavari basin.',
        climate: 'Semi-arid',
        soilType: 'Red and Black',
        keyDistricts: ['Hyderabad', 'Warangal', 'Nizamabad']
    },
    'tripura': {
        agriGDP: '24%',
        agricultural: 'Rubber, bamboo, and rice plantations.',
        ndviAnalysis: 'Humid subtropical vegetation peaks.',
        geographic: 'Hilly terrain with five major ranges.',
        climate: 'Tropical',
        soilType: 'Red and Yellow',
        keyDistricts: ['Agartala', 'Udaipur', 'Ambassa']
    },
    'uttar-pradesh': {
        agriGDP: '25%',
        agricultural: 'Largest producer of sugarcane and food grains.',
        ndviAnalysis: 'Massive NDVI footprint across the Indo-Gangetic plain.',
        geographic: 'Deep fertile alluvial plains of Ganga.',
        climate: 'Subtropical',
        soilType: 'Alluvial',
        keyDistricts: ['Lucknow', 'Kanpur', 'Varanasi']
    },
    'uttarakhand': {
        agriGDP: '14%',
        agricultural: 'Organic hills farming and Basmati rice in plains.',
        ndviAnalysis: 'Sharp contrast between Terai plains and Himadri hills.',
        geographic: 'Himalayan state with vast forest cover.',
        climate: 'Montane',
        soilType: 'Mountain soils',
        keyDistricts: ['Dehradun', 'Haridwar', 'Nainital']
    },
    'west-bengal': {
        agriGDP: '20%',
        agricultural: 'Leading producer of rice and jute.',
        ndviAnalysis: 'Highest NDVI in Sundarbans and Himalayan foothills.',
        geographic: 'Deltaic plains of Ganga and Brahmaputra.',
        climate: 'Tropical Wet',
        soilType: 'Alluvial and Red',
        keyDistricts: ['Kolkata', 'Darjeeling', 'Burdwan']
    },
    'jammu-kashmir': {
        agriGDP: '21%',
        agricultural: 'Saffron and temperate fruits (Apples).',
        ndviAnalysis: 'Valley NDVI reflects intensive seasonal orchard growth.',
        geographic: 'Mountainous with fertile valleys.',
        climate: 'Montane',
        soilType: 'Mountain and Alluvial',
        keyDistricts: ['Srinagar', 'Jammu', 'Anantnag']
    },
    'ladakh': {
        agriGDP: '12%',
        agricultural: 'Cold desert agriculture; Seabuckthorn.',
        ndviAnalysis: 'Limited NDVI confined to river valleys.',
        geographic: 'High altitude cold desert plateau.',
        climate: 'Cold Arid',
        soilType: 'Desert soils',
        keyDistricts: ['Leh', 'Kargil']
    },
    'delhi': {
        agriGDP: '5%',
        agricultural: 'Peripheral urban farming for city supply.',
        ndviAnalysis: 'Urban heat island effect with sparse green NDVI.',
        geographic: 'Yamuna floodplains and Aravalli ridge.',
        climate: 'Subtropical Semi-arid',
        soilType: 'Alluvial',
        keyDistricts: ['North Delhi', 'South West Delhi']
    }
};
