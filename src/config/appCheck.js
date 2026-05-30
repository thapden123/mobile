import appCheck from '@react-native-firebase/app-check';

export const initAppCheck = async () => {
    const provider = appCheck().newReactNativeFirebaseAppCheckProvider();

    await provider.configure({
        android: {
            provider: __DEV__ ? 'debug' : 'playIntegrity',
            debugToken: '4A7FC24E-F688-4075-A4CB-270876565730',
        },
        apple: {
            provider: __DEV__ ? 'debug' : 'deviceCheck',
            debugToken: '4A7FC24E-F688-4075-A4CB-270876565730',
        },
    });

    await appCheck().initializeAppCheck({
        provider,
        isTokenAutoRefreshEnabled: true,
    });

    return true;
};