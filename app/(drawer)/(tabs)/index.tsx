// import HomeIndex from '../../index';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect } from 'react';
import HomeIndex from '../../index';



export default function HomeTab() {

    useEffect(() => {
        console.log('inside useeffect');
        const checkLoginStatus = async () => {
            const userToken = await AsyncStorage.getItem('token');
            if (!userToken) {
                // If no token, redirect to sign-in
                router.push('/auth/signin')
                console.log('22 not');
                // return;
            } else {
                console.log('line no 25', userToken);

            }

            // console.log('line no 26', userToken);
        };

        checkLoginStatus();
    }, []);

    return (
        <HomeIndex />
    )
}