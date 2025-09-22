import { useEffect, useState } from "react";
import { Text, View } from 'react-native';
import HeroCard from "../HeroCard";
import { TableRowBatter } from "../utils";

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

export default function Summary() {

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {

        if (wsData?.summary) {
            console.log(wsData?.summary);
            if (Array.isArray(wsData?.summary)) return;
            setData(wsData?.summary);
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

                    <View className='gap-6'>

                        <View
                            className='rounded-md'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >

                            <View>

                                <View
                                    className='px-4 pr-1 py-2 bg-[#B3DFFF] flex-row items-center justify-between'
                                    style={{
                                        borderTopLeftRadius: 4,
                                        borderTopRightRadius: 4,
                                    }}

                                >
                                    <Text className='text-lg font-semibold color-[#393939]'>TOP PERFOMERS</Text>
                                </View>


                                <View>

                                    <TableRowBatter
                                        name={"Batsman"}
                                        c1={"R"}
                                        c2={"B"}
                                        c3={"4s"}
                                        c4={"6s"}
                                        c5={"SR"}
                                        headerRow={true}
                                        customStyle={{
                                            borderTopLeftRadius: 4,
                                            borderTopRightRadius: 4,
                                        }}
                                    />

                                    {data?.battingPlayer?.map((player) => {
                                        return (
                                            <TableRowBatter
                                                key={player?._id}
                                                id={player?._id}
                                                name={String(player?.userName)}
                                                c1={String(player?.batting?.runs)}
                                                c2={String(player?.batting?.ball)}
                                                c3={String(player?.batting?.four)}
                                                c4={String(player?.batting?.six)}
                                                c5={String(player?.batting?.strikeRate)}
                                            />
                                        );
                                    })}

                                    <TableRowBatter
                                        name={"Bowler"}
                                        c1={"O"}
                                        c2={"R"}
                                        c3={"M"}
                                        c4={"W"}
                                        c5={"ECO"}
                                        headerRow={true}
                                    />

                                    {data?.bowlingPlayer?.map((player) => {
                                        return (
                                            <TableRowBatter
                                                key={player?._id}
                                                id={player?._id}
                                                name={String(player.userName)}
                                                c1={String(player.bowling?.over)}
                                                c2={String(player.bowling?.runs)}
                                                c3={String(player.bowling?.maiden)}
                                                c4={String(player.bowling?.wicket)}
                                                c5={String(player.bowling?.economy)}
                                            />
                                        );
                                    })}

                                </View>


                            </View>

                        </View>

                        <View
                            className='rounded-md'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >

                            <View>

                                <View
                                    className='px-4 pr-1 py-2 bg-[#B3DFFF] flex-row items-center justify-between'
                                    style={{
                                        borderTopLeftRadius: 4,
                                        borderTopRightRadius: 4,
                                    }}

                                >
                                    <Text className='text-lg font-semibold color-[#393939]'>Match Heroes</Text>
                                </View>

                                <View className="p-3 gap-3">
                                    {data?.matchHeros?.map((hero) => {
                                        return <HeroCard hero={hero} key={hero?.id} />;
                                    })}
                                </View>


                            </View>

                        </View>

                    </View>

                )
            }

        </View>
    )
}