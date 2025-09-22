import dayjs from 'dayjs';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

// export default function Info({ wsData }) {
export default function Info() {
    
    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {
        
        if (wsData?.infoData) {

            if (Array.isArray(wsData?.infoData)) return;
            setData(wsData?.infoData);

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

                    <View
                        className='rounded-md'
                        style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                    >

                        <View>

                            <View
                                className='px-4 py-3 bg-[#B3DFFF]'
                                style={{
                                    borderTopLeftRadius: 4,
                                    borderTopRightRadius: 4,
                                }}
                            >
                                <Text className='text-lg font-semibold'>SQUADS</Text>
                            </View>

                            <View className='px-4 py-6 gap-6'>

                                <View className='flex-row items-center gap-5'>
                                    <Avatar.Image size={55} source={{ uri: data?.squads?.teamA?.profile }} />
                                    {/* <Avatar.Image size={24} source={{ uri : 'https://www.smartscorer.com/backend/profile/teams_profile/PEwAys0Grtp1Uax_682ed12898266.png' }} /> */}
                                    <Text className='text-lg font-semibold'>{data?.squads?.teamA?.name}</Text>
                                </View>

                                <View className='flex-row items-center gap-5'>
                                    <Avatar.Image size={55} source={{ uri: data?.squads?.teamB?.profile }} />
                                    <Text className='text-lg font-semibold'>{data?.squads?.teamB?.name}</Text>
                                </View>

                            </View>

                        </View>

                        <View>

                            <View className='px-4 py-3 bg-[#B3DFFF]'>
                                <Text className='text-lg font-semibold'>INFO</Text>
                            </View>

                            <View className='px-4 py-6 flex-row items-center'>

                                <View className='gap-3'>
                                    <View className='flex-row'>
                                        <View className='w-[110]'>
                                            <Text className='font-semibold'>Tournament</Text>
                                        </View>
                                        <Link href={data?.info.torData?._id?.$oid}>
                                            <Text className='font-semibold color-primary'>{data?.info.torData.torName}</Text>
                                        </Link>
                                    </View>

                                    <View className='flex-row'>
                                        <View className='w-[110]'>
                                            <Text className='font-semibold'>Round</Text>
                                        </View>
                                        <Text className='font-semibold'>{data.info.round}</Text>
                                    </View>

                                    <View className='flex-row'>
                                        <View className='w-[110]'>
                                            <Text className='font-semibold'>Date & Time</Text>
                                        </View>
                                        <Text className='font-semibold'> {dayjs(data?.info?.dateTime).format("DD MMM YYYY")}</Text>
                                    </View>

                                    <View className='flex-row'>
                                        <View className='w-[110]'>
                                            <Text className='font-semibold'>Ground</Text>
                                        </View>
                                        <Link href={data?.info?.ground?.address}>
                                            <Text className='font-semibold color-primary'>{data?.info?.ground?.name}</Text>
                                        </Link>
                                    </View>

                                    <View className='flex-row'>
                                        <View className='w-[110]'>
                                            <Text className='font-semibold'>City</Text>
                                        </View>
                                        <Text className='font-semibold'>{data?.info?.city}</Text>
                                    </View>

                                </View>

                            </View>

                        </View>

                        <View>

                            <View className='px-4 py-3 bg-[#B3DFFF]'>
                                <Text className='text-lg font-semibold'>MATCH OFFICIALS</Text>
                            </View>

                            <View className='px-4 py-6 flex-row items-center'>

                                <View className='gap-3'>

                                    {
                                        data?.matchOfficials?.umpires?.length > 0 && (
                                            <View className='flex-row'>
                                                <View className='w-[110]'>
                                                    <Text className='font-semibold'>Umpires</Text>
                                                </View>
                                                <View>
                                                    {data?.matchOfficials.umpires.map((u) => {                                                        
                                                        return (
                                                            // <Link href={`/player/${u._id.$oid}/cricket/matches`} key={u?.userName}>
                                                            <Link href={`/`} key={u?.userName}>
                                                                <Text className='font-semibold color-primary'>{u?.userName}</Text>
                                                            </Link>
                                                        )
                                                    })}
                                                </View>
                                            </View>
                                        )
                                    }

                                    {
                                        data?.matchOfficials?.scorer?.userName && (
                                            <View className='flex-row'>
                                                <View className='w-[110]'>
                                                    <Text className='font-semibold'>Scorer</Text>
                                                </View>
                                                <Link href={`/player/${data?.matchOfficials?.scorer?._id?.$oid}/cricket/matches`}>
                                                    <Text className='font-semibold color-primary'>{data?.matchOfficials?.scorer?.userName}</Text>
                                                </Link>
                                            </View>
                                        )
                                    }

                                    {
                                        data?.matchOfficials?.commentators?.userName && (
                                            <View className='flex-row'>
                                                <View className='w-[110]'>
                                                    <Text className='font-semibold'>Commentator</Text>
                                                </View>
                                                <Link href={`/player/${data.matchOfficials.commentators._id.$oid}/cricket/matches`}>
                                                    <Text className='font-semibold color-primary'>{data?.matchOfficials?.commentators?.userName}</Text>
                                                </Link>
                                            </View>
                                        )
                                    }

                                    {
                                        data?.matchOfficials?.refree?.userName && (
                                            <View className='flex-row'>
                                                <View className='w-[110]'>
                                                    <Text className='font-semibold'>Refree</Text>
                                                </View>
                                                <Link href={`/player/${data.matchOfficials.refree._id.$oid}/cricket/matches`}>
                                                    <Text className='font-semibold color-primary'>{data?.matchOfficials?.refree?.userName}</Text>
                                                </Link>
                                            </View>
                                        )
                                    }

                                    {
                                        data?.matchOfficials?.livestreamer?.userName && (
                                            <View className='flex-row'>
                                                <View className='w-[110]'>
                                                    <Text className='font-semibold'>Live Streamer</Text>
                                                </View>
                                                <Link href={`/player/${data.matchOfficials.livestreamer._id.$oid}/cricket/matches`}>
                                                    <Text className='font-semibold color-primary'>{data?.matchOfficials?.livestreamer?.userName}</Text>
                                                </Link>
                                            </View>
                                        )
                                    }


                                </View>
                                {/* <View className='gap-3 w-[110]'>
                        <Text className='font-semibold'>Scorer</Text>
                    </View> */}

                                {/* <View className='gap-3'>
                        <Link href={'/'}>
                            <Text className='font-semibold color-primary'>BOSS</Text>
                        </Link>
                    </View> */}

                            </View>

                        </View>

                    </View >
                )
            }


        </View >

    )
}