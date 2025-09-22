import PlayerCard from "@/components/cards/PlayerCard";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Button } from 'react-native-paper';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

export default function Teams() {

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {
        if (wsData?.teamData) {
            if (Array.isArray(wsData?.teamData)) return;
            setData(wsData?.teamData);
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

                    <View className="gap-6">


                        <View
                            className="p-3 gap-3"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                                borderRadius: 5,
                            }}
                        >


                            <Button
                                mode="contained"
                                contentStyle={{ flexDirection: 'row-reverse' }}
                                labelStyle={{ textTransform: 'capitalize' }}
                                onPress={() => console.log('Pressed')}
                                icon="arrow-right" // this will now go to the right
                            >
                                {data?.teamA?.name}
                            </Button>

                            <View className="gap-3">

                                {data?.teamAPlayers?.map((item) => {
                                    return (
                                        <PlayerCard
                                            key={item?._id?.$oid}
                                            playerData={item}
                                            href={`/player/${item?._id?.$oid}/cricket/matches`}
                                            extraDetails
                                        />
                                    );
                                })}

                            </View>


                        </View>

                        <View
                            className="p-3 gap-3"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                                borderRadius: 5,
                            }}
                        >


                            <Button
                                mode="contained"
                                contentStyle={{ flexDirection: 'row-reverse' }}
                                labelStyle={{ textTransform: 'capitalize' }}
                                onPress={() => console.log('Pressed')}
                                icon="arrow-right" // this will now go to the right
                            >
                                {data?.teamB?.name}
                            </Button>

                            <View className="gap-3">

                                {data?.teamBPlayers?.map((item) => {
                                    return (
                                        <PlayerCard
                                            key={item?._id?.$oid}
                                            playerData={item}
                                            href={`/player/${item?._id?.$oid}/cricket/matches`}
                                            extraDetails
                                        />
                                    );
                                })}

                            </View>


                        </View>

                    </View>
                )
            }
        </View>
    )
}