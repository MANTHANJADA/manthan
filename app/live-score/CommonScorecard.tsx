import dayjs from 'dayjs';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Icon, IconButton } from 'react-native-paper';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

// export default function CommonScorecard({ wsData }) {
export default function CommonScorecard() {

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {

        if (wsData?.fullScore) {

            if (Array.isArray(wsData?.fullScore)) return;
            setData(wsData?.fullScore);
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

                    <View style={{ borderBottomWidth: 1, borderColor: '#e4e4e4' }}>

                        <View
                            className='py-1 px-4 flex-row items-center justify-between'
                            style={{
                                borderBottomWidth: 1,
                                borderColor: '#e4e4e4'
                            }}
                        >
                            <Text className="color-primary italic text-lg font-semibold"> {data?.torName?.torName}</Text>
                            <View className='flex-row gap-1 items-center'>
                                <Text
                                    className='bg-primary text-center px-2 py-1 rounded-md color-white font-semibold uppercase'
                                    numberOfLines={1}
                                >
                                    {data?.matchStatus}
                                </Text>
                                <IconButton
                                    icon="share"
                                    size={25}
                                    style={{ margin: 0 }}
                                    onPress={() => console.log('Pressed')}
                                />
                            </View>
                        </View>

                        <View className='px-4 py-5 gap-4'>

                            <View>

                                <View className='flex-row gap-2 items-center'>
                                    <Text className='color-primary font-semibold uppercase' numberOfLines={1}>{data?.cityName}</Text>
                                    <Text className='color-[#8090B5]'>
                                        {data?.dateTime
                                            ? dayjs(data?.dateTime).format("MMMM D, YYYY h:mm A")
                                            : ""
                                        }
                                    </Text>
                                    <TouchableOpacity>
                                        <Link href={data?.ground?.address}>
                                            <Icon source="map-marker" size={24} color="#CC5555" />
                                        </Link>
                                    </TouchableOpacity>

                                    {
                                        data?.matchDay && (
                                            <Text className='color-[#8090B5]'>{data?.matchDay}</Text>
                                        )
                                    }
                                </View>


                                <Text className='color-[#8090B5]'>{data?.toss}</Text>

                            </View>

                            <View className='gap-1'>

                                <View className='flex-row items-center justify-between'>
                                    <Text className='text-xl' style={{ fontWeight: data?.currentBatting == data?.teamA ? 600 : 400 }}>
                                        {data?.teamA}{" "}
                                        {data?.currentBatting == data?.teamA &&
                                            data?.matchStatus == "live" &&
                                            "*"}
                                    </Text>
                                    <Text className='text-xl' style={{ fontWeight: data?.currentBatting == data?.teamA ? 600 : 400 }}>{data?.firstinning}</Text>
                                </View>

                                <View className='flex-row items-center justify-between'>
                                    <Text className='text-xl' style={{ fontWeight: data?.currentBatting == data?.teamB ? 600 : 400 }}>
                                        {data?.teamB}
                                        {data?.currentBatting == data?.teamB &&
                                            data?.matchStatus == "live" &&
                                            "*"}
                                    </Text>
                                    <Text className='text-xl' style={{ fontWeight: data?.currentBatting == data?.teamB ? 600 : 400 }}>{data?.secondinning}</Text>
                                </View>

                            </View>

                            <Text className='color-primary'>{data?.matchInfo}</Text>

                        </View>
                    </View>

                )
            }
        </View>
    )
}