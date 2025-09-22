import MVPCard from "@/components/cards/MVPCard";
import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

export default function Mvp() {

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {
        if (wsData?.mvpData) {
            if (Array.isArray(wsData?.mvpData)) return;
            setData(wsData?.mvpData);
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

                    data?.mvp?.length > 0 ? (

                        <View
                            className="p-3 gap-3"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                                borderRadius: 5,
                            }}
                        >

                            {data?.mvp?.map((p, i) => {
                                return (
                                    <MVPCard
                                        key={i}
                                        mvp={p}
                                        isGolden={i < 3}
                                        href={`/player/${p?.id}/cricket/matches`}
                                    />
                                );
                            })}
                        </View>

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
        </View>
    )
}