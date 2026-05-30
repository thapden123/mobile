import appCheck from '@react-native-firebase/app-check';
import auth from '@react-native-firebase/auth';
import axios from 'axios';

const apiClient = axios.create({
    baseURL: process.env.API_URL, 
});

apiClient.interceptors.request.use(async (config) => {
    const { token: appCheckToken } = await appCheck().getToken();
    
    config.headers['X-Firebase-AppCheck'] = appCheckToken;

    const user = auth().currentUser;
    if (user) {
        const authToken = await user.getIdToken();
        config.headers['Authorization'] = `Bearer ${authToken}`;
    }

    return config;
});

export default apiClient;