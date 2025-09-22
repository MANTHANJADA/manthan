import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Icon } from 'react-native-paper';
import { TableRowBatterExtended, TableRowBowler } from '../utils';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';


export default function Scorecard() {

    const [data, setData] = useState(null);
    const [isDisplay, setIsDisplay] = useState<any>({});

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {

        if (wsData?.scorecard) {

            if (Array.isArray(wsData?.scorecard)) return;
            setData(wsData?.scorecard);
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

                        {data?.scorecard?.map((item, i) => {

                            return (

                                <View
                                    className='rounded-md'
                                    style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                                    key={i}
                                >

                                    <View>

                                        <Pressable
                                            onPress={() =>
                                                setIsDisplay((old) => {
                                                    return {
                                                        ...old,
                                                        [i]: old[i] != undefined ? !old[i] : false
                                                        // [i]: old[i] ? !old[i] : true
                                                    }
                                                })
                                            }
                                        >

                                            <View
                                                className='px-4 pr-1 py-2 bg-[#B3DFFF] flex-row items-center justify-between'
                                                style={{
                                                    borderTopLeftRadius: 4,
                                                    borderTopRightRadius: 4,
                                                }}

                                            >
                                                <Text className='text-lg font-semibold color-[#393939]'>{item?.battingTeam}</Text>
                                                <View className='flex-row items-center gap-1'>
                                                    <Text className='text-lg font-semibold color-[#393939]'>{item?.score}</Text>
                                                    <Icon
                                                        // source="chevron-down"
                                                        source={
                                                            isDisplay[i] != undefined
                                                                ? (
                                                                    isDisplay[i]
                                                                        ? 'chevron-down'
                                                                        : 'chevron-up'
                                                                ) : 'chevron-down'

                                                        }
                                                        color={'#393939'}
                                                        size={30}
                                                    />
                                                </View>
                                            </View>
                                        </Pressable>

                                        {
                                            item?.playedBatsman?.length > 0 && (

                                                <View style={{ display : isDisplay[i] != undefined ? (isDisplay[i] ? "flex" : "none") : "flex", }}>

                                                    <TableRowBatterExtended
                                                        name={"Batting"}
                                                        c1={"R"}
                                                        c2={"B"}
                                                        c3={"4s"}
                                                        c4={"6s"}
                                                        c5={"SR"}
                                                        headerRow={true}
                                                    />

                                                    {item?.playedBatsman?.map((batter, index) => {
                                                        return (
                                                            <TableRowBatterExtended
                                                                key={index}
                                                                id={batter?._id?.$oid}
                                                                name={batter?.userName}
                                                                outInfo={batter?.batting?.outStyle}
                                                                c1={batter?.batting?.runs}
                                                                c2={batter?.batting?.ball}
                                                                c3={batter?.batting?.four}
                                                                c4={batter?.batting?.six}
                                                                c5={batter?.batting?.strikeRate}
                                                                notOut={batter?.batting?.outStyle == "NotOut"}
                                                            />
                                                        );
                                                    })}


                                                    <View>

                                                        <View className='px-3 py-2 pr-1'
                                                            style={{
                                                                borderBottomWidth: 1,
                                                                borderColor: '#F1F1F1'
                                                            }}
                                                        >

                                                            <View className='flex-row items-center'>
                                                                <View className='w-[40%]'>
                                                                    <Text className='text-lg font-normal color-[#393939]'>Extras</Text>
                                                                </View>

                                                                {item?.extra?.by > -1 && (
                                                                    <View className='flex-row w-[60%]'>
                                                                        <Text className='text-md font-semibold w-[70%] text-center'>{`(b ${item?.extra?.by}, lb ${item?.extra?.LB}, nb ${item?.extra?.NB}, w ${item?.extra?.W})`}</Text>
                                                                        <Text className='font-semibold w-[30%] text-center'>
                                                                            {Object.keys(item?.extra).reduce(
                                                                                (a, k) => a + item?.extra[k],
                                                                                0
                                                                            )}
                                                                        </Text>
                                                                    </View>
                                                                )}
                                                            </View>

                                                        </View>

                                                        <View className='p-3 pr-1'
                                                            style={{
                                                                borderBottomWidth: 1,
                                                                borderColor: '#F1F1F1'
                                                            }}
                                                        >

                                                            <View className='flex-row items-center'>
                                                                <View className='w-[30%]'>
                                                                    <Link href={'/'}>
                                                                        <Text className='text-xl font-semibold uppercase color-[#393939]'>TOTAL</Text>
                                                                    </Link>
                                                                </View>
                                                                <View className='flex-row w-[70%]'>
                                                                    <Text className='text-md font-semibold w-[50%] text-center'>{item?.totalOver}</Text>
                                                                    <Text className='font-semibold w-[50%] text-center'>{item?.score}</Text>
                                                                </View>
                                                            </View>

                                                        </View>

                                                        <View className='p-3 pt-2 gap-4'>
                                                            {item?.notPlayBatsman?.length > 0 && (
                                                                <View>
                                                                    <Text className='text-lg font-semibold color-[#393939]'>Did not bat:</Text>
                                                                    <Text className='capitalize'>
                                                                        {item?.notPlayBatsman?.join(", ")}
                                                                    </Text>
                                                                </View>
                                                            )}

                                                            {item?.fallsOfWickets?.length > 0 && (
                                                                <View>
                                                                    <Text className='text-lg font-semibold color-[#393939]'>Fall of wickets:</Text>
                                                                    <Text className='capitalize'>
                                                                        11-1 (abhishek sharma, 0.5 OV)
                                                                    </Text>
                                                                </View>
                                                            )}

                                                        </View>

                                                    </View>

                                                    {/* <View className='px-3 py-2 pr-1 bg-[#F6F7F8] flex-row items-center'>
                                                <View className='w-[55%]'>
                                                    <Text className='font-bold'>BOWLING</Text>
                                                </View>
                                                <View className='flex-row w-[45%]'>
                                                    <Text className='font-bold w-[19%] text-center'>O</Text>
                                                    <Text className='font-bold w-[16%] text-center'>M</Text>
                                                    <Text className='font-bold w-[19%] text-center'>R</Text>
                                                    <Text className='font-bold w-[16%] text-center'>W</Text>
                                                    <Text className='font-bold w-[30%] text-center'>ECO</Text>
                                                </View>
                                                    </View> */}

                                                    <TableRowBowler
                                                        name={"Bowling"}
                                                        c1={"O"}
                                                        c2={"M"}
                                                        c3={"R"}
                                                        c4={"W"}
                                                        c5={"ECO"}
                                                        headerRow={true}
                                                    />

                                                    {item?.bowlingTeam?.map((item) => {
                                                        return (
                                                            <TableRowBowler
                                                                key={item?._id?.$oid}
                                                                id={item?._id?.$oid}
                                                                name={item?.userName}
                                                                c1={item?.bowling?.over}
                                                                c2={item?.bowling?.maiden}
                                                                c3={item?.bowling?.runs}
                                                                c4={item?.bowling?.wicket}
                                                                c5={item?.bowling?.economy}
                                                            />
                                                        );
                                                    })}


                                                </View>

                                            )
                                        }
                                    </View>

                                </View>

                            );
                        })}

                        {/* <View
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
                                    <Text className='text-lg font-semibold color-[#393939]'>AS TITANS (1st inning)</Text>
                                    <View className='flex-row items-center gap-1'>
                                        <Text className='text-lg font-semibold color-[#393939]'>22/1 (10.1 Ov)</Text>
                                        <Icon
                                            source="chevron-down"
                                            color={'#393939'}
                                            size={30}
                                        />
                                    </View>
                                </View>

                                <View>

                                    <View
                                        className='px-3 py-2 pr-1 bg-[#F6F7F8] flex-row items-center'
                                        style={{
                                            borderTopLeftRadius: 4,
                                            borderTopRightRadius: 4,
                                        }}
                                    >
                                        <View className='w-[55%]'>
                                            <Text className='font-bold'>BATTING</Text>
                                        </View>
                                        <View className='flex-row w-[45%]'>
                                            <Text className='font-bold w-[19%] text-center'>R</Text>
                                            <Text className='font-bold w-[19%] text-center'>B</Text>
                                            <Text className='font-bold w-[16%] text-center'>4s</Text>
                                            <Text className='font-bold w-[16%] text-center'>6s</Text>
                                            <Text className='font-bold w-[30%] text-center'>SR</Text>
                                        </View>
                                    </View>

                                    <View>

                                        <View
                                            className='flex-row items-center px-3 py-2 pr-1'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >
                                            <View className='w-[55%]'>
                                                <Link href={'/'}>
                                                    <Text className='font-normal uppercase'>JAYDEEP D. PALADIYA</Text>
                                                </Link>
                                                <Text className='color-[#BDA4A9] text-xs font-semibold uppercase'>b BHAVESH N. PALADIYA</Text>
                                            </View>
                                            <View className='flex-row w-[45%]'>
                                                <Text className='font-normal w-[19%] text-center'>2</Text>
                                                <Text className='font-normal w-[19%] text-center'>3</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[30%] text-center'>66.67</Text>
                                            </View>
                                        </View>

                                        <View className='flex-row items-center px-3 py-2 pr-1 relative'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >

                                            <View className='absolute bg-primary h-[47]'
                                                style={{
                                                    borderWidth: 1,
                                                    borderColor: '#0088EA'
                                                }}
                                            ></View>

                                            <View className='w-[55%]'>
                                                <Link href={'/'}>
                                                    <Text className='font-normal uppercase'>KAMAL P. PALADIYA</Text>
                                                </Link>
                                                <Text className='color-[#BDA4A9] text-xs font-semibold uppercase'>NotOut</Text>
                                            </View>
                                            <View className='flex-row w-[45%]'>
                                                <Text className='font-normal w-[19%] text-center'>7</Text>
                                                <Text className='font-normal w-[19%] text-center'>29</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[30%] text-center'>24.14</Text>
                                            </View>
                                        </View>

                                        <View className='flex-row items-center px-3 py-2 pr-1 relative'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >

                                            <View className='absolute bg-primary h-[47]'
                                                style={{
                                                    borderWidth: 1,
                                                    borderColor: '#0088EA'
                                                }}
                                            ></View>

                                            <View className='w-[55%]'>
                                                <Link href={'/'}>
                                                    <Text className='font-normal uppercase'>DINESH L. NAROLA</Text>
                                                </Link>
                                                <Text className='color-[#BDA4A9] text-xs font-semibold uppercase'>NotOut</Text>
                                            </View>
                                            <View className='flex-row w-[45%]'>
                                                <Text className='font-normal w-[19%] text-center'>13</Text>
                                                <Text className='font-normal w-[19%] text-center'>29</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[30%] text-center'>40.83</Text>
                                            </View>
                                        </View>

                                    </View>

                                    <View>

                                        <View className='px-3 py-2 pr-1'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >

                                            <View className='flex-row items-center'>
                                                <View className='w-[40%]'>
                                                    <Link href={'/'}>
                                                        <Text className='text-lg font-normal color-[#393939]'>Extras</Text>
                                                    </Link>
                                                </View>
                                                <View className='flex-row w-[60%]'>
                                                    <Text className='text-md font-semibold w-[70%] text-center'>(b 0, lb 0, nb 0, w 0)</Text>
                                                    <Text className='font-semibold w-[30%] text-center'>0</Text>
                                                </View>
                                            </View>

                                        </View>

                                        <View className='p-3 pr-1'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >

                                            <View className='flex-row items-center'>
                                                <View className='w-[30%]'>
                                                    <Link href={'/'}>
                                                        <Text className='text-xl font-semibold uppercase color-[#393939]'>TOTAL</Text>
                                                    </Link>
                                                </View>
                                                <View className='flex-row w-[70%]'>
                                                    <Text className='text-md font-semibold w-[50%] text-center'>10.1 Ov (RR: 2.16)</Text>
                                                    <Text className='font-semibold w-[50%] text-center'>22/1 (10.1 Ov)</Text>
                                                </View>
                                            </View>

                                        </View>

                                        <View className='p-3 pt-2 gap-4'>
                                            <View>
                                                <Text className='text-lg font-semibold color-[#393939]'>Did not bat:</Text>
                                                <Text className='capitalize'>
                                                    DISHANT A. NAROLA, DHARMIK P. PALADIYA, BHAGVAT R. PALADIYA, RUSHAN K. BADRUKHIYA, SANJAY V. PALADIYA, RAJU V. PALADIYA, SANDIP J. NAROLA, MILAN K. PALADIYA
                                                </Text>
                                            </View>
                                            <View>
                                                <Text className='text-lg font-semibold color-[#393939]'>Fall of wickets:</Text>
                                                <Text className='capitalize'>
                                                    3-1 (JAYDEEP D. PALADIYA, 1.4 OV)
                                                </Text>
                                            </View>
                                        </View>

                                    </View>

                                    <View className='px-3 py-2 pr-1 bg-[#F6F7F8] flex-row items-center'>
                                        <View className='w-[55%]'>
                                            <Text className='font-bold'>BOWLING</Text>
                                        </View>
                                        <View className='flex-row w-[45%]'>
                                            <Text className='font-bold w-[19%] text-center'>O</Text>
                                            <Text className='font-bold w-[16%] text-center'>M</Text>
                                            <Text className='font-bold w-[19%] text-center'>R</Text>
                                            <Text className='font-bold w-[16%] text-center'>W</Text>
                                            <Text className='font-bold w-[30%] text-center'>ECO</Text>
                                        </View>
                                    </View>

                                    <View>

                                        <View className='flex-row items-center px-3 py-2 pr-1'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >
                                            <View className='w-[55%]'>
                                                <Link href={'/'}>
                                                    <Text className='font-normal uppercase'>RAVI G. PALADIYA</Text>
                                                </Link>
                                            </View>
                                            <View className='flex-row w-[45%]'>
                                                <Text className='font-normal w-[19%] text-center'>1</Text>
                                                <Text className='font-normal w-[19%] text-center'>0</Text>
                                                <Text className='font-normal w-[16%] text-center'>1</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[30%] text-center'>1.00</Text>
                                            </View>
                                        </View>

                                        <View className='flex-row items-center px-3 py-2 pr-1'
                                            style={{
                                                borderBottomWidth: 1,
                                                borderColor: '#F1F1F1'
                                            }}
                                        >
                                            <View className='w-[55%]'>
                                                <Link href={'/'}>
                                                    <Text className='font-normal uppercase'>mitchell starc</Text>
                                                </Link>
                                            </View>
                                            <View className='flex-row w-[45%]'>
                                                <Text className='font-normal w-[19%] text-center'>1</Text>
                                                <Text className='font-normal w-[19%] text-center'>0</Text>
                                                <Text className='font-normal w-[16%] text-center'>11</Text>
                                                <Text className='font-normal w-[16%] text-center'>0</Text>
                                                <Text className='font-normal w-[30%] text-center'>11.00</Text>
                                            </View>
                                        </View>

                                    </View>

                                </View>

                            </View>

                        </View> */}

                    </View>

                )
            }
        </View>


    )
}