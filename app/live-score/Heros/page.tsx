import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import { Button } from 'react-native-paper';
import HeroCard from "../HeroCard";

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

export default function Heros() {

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {
        if (wsData?.herosData) {
            if (Array.isArray(wsData?.herosData)) return;
            setData(wsData?.herosData);
        }
    }, [wsData])

    return (
        <View>
            {
                data == null ? (
                    <View className='h-200 items-center justify-center'>
                        <Text>
                            Loading...
                        </Text>
                    </View>

                ) : (

                    data?.heros?.length > 0 ? (


                        <View className="gap-4">

                            <Button mode="contained" onPress={() => console.log('Pressed')}>
                                DOWNLOAD HERO CARDS AS PNG
                            </Button>

                            <View
                                className="p-3 gap-3"
                                style={{
                                    borderWidth: 1,
                                    borderColor: '#E1E1E1',
                                    borderRadius: 5,
                                }}
                            >
                                {data?.heros?.map((hero, index) => (
                                    <HeroCard hero={hero} key={index} />
                                ))}
                            </View>
                        </View >
                    ) : (

                        <View
                            className="p-3 gap-3"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                                borderRadius: 5,
                                height: 250,
                                alignItems: 'center',
                                justifyContent: 'center',
                                paddingHorizontal: 15,
                                gap: 5
                            }}
                        >

                            <Image
                                // source={require('../../assets/images/goldenBall.jpg')}
                                className="rounded-lg"
                                source={require('../../../assets/images/leaderBoard.png')}
                                style={{ width: 100, height: 100 }}
                            />
                            <Text className="text-center text-lg font-semibold">Heros of the Match will be automatically selected once the game ends. You can view the Heros after the match ends.</Text>
                        </View>
                    )

                )
            }
        </View >
    )
}