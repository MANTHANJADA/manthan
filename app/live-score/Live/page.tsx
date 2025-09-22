import BallIndicator from '@/components/BallIndicator';
import CommentaryRow, { OtherCommentary } from '@/components/CommentaryRow';
import { RootState } from '@/reduxtoolkit/store';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Icon } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { TableRowBatter } from '../utils';

// export default function Live({ wsData }) {
export default function Live() {
    console.log('live page');
    
    const [data, setData] = useState(null);
    
    const wsData = useSelector((state : RootState) => state.liveScore.rawMessage);


    useEffect(() => {
        if (wsData?.liveScore) {
            if (Array.isArray(wsData?.liveScore)) return;
            setData(wsData?.liveScore);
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

                    <View className='gap-3'>

                        <View
                            className='rounded-md'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >
                            
                            <View>

                                <TableRowBatter
                                    name={"Batting"}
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

                                {data?.striker?._id?.$oid && (
                                    <TableRowBatter
                                        id={data?.striker?._id?.$oid}
                                        name={String(data?.striker?.userName + "*")}
                                        c1={String(data?.striker?.batting?.runs)}
                                        c2={String(data?.striker?.batting?.ball)}
                                        c3={String(data?.striker?.batting?.four)}
                                        c4={String(data?.striker?.batting?.six)}
                                        c5={String(data?.striker?.batting?.strikeRate)}
                                    />
                                )}

                                {data?.nonStriker?._id?.$oid && (
                                    <TableRowBatter
                                        id={data?.nonStriker?._id?.$oid}
                                        name={String(data?.nonStriker?.userName)}
                                        c1={String(data?.nonStriker?.batting?.runs)}
                                        c2={String(data?.nonStriker?.batting?.ball)}
                                        c3={String(data?.nonStriker?.batting?.four)}
                                        c4={String(data?.nonStriker?.batting?.six)}
                                        c5={String(data?.nonStriker?.batting?.strikeRate)}
                                    />
                                )}

                                <TableRowBatter
                                    name={"BOWLING"}
                                    c1={"O"}
                                    c2={"R"}
                                    c3={"M"}
                                    c4={"W"}
                                    c5={"ECO"}
                                    headerRow={true}
                                />

                                {data?.bowler?._id?.$oid && (
                                    <TableRowBatter
                                        id={data?.bowler?._id?.$oid}
                                        name={String(data?.bowler?.userName + "*")}
                                        c1={String(data?.bowler?.bowling?.over)}
                                        c2={String(data?.bowler?.bowling?.runs)}
                                        c3={String(data?.bowler?.bowling?.maiden)}
                                        c4={String(data?.bowler?.bowling?.wicket)}
                                        c5={String(data?.bowler?.bowling?.economy)}
                                    />
                                )}

                            </View>

                        </View>

                        <View
                            className='rounded-md p-2 px-4 gap-3'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >
                            <View className='flex-row gap-3'>
                                <Text className='font-semibold'>Current Partnership:</Text>
                                <Text className='color-[#808080]'>{data?.currentPartnership}</Text>
                            </View>

                            <ScrollView horizontal showsHorizontalScrollIndicator={false}  >
                                <View className='flex-row gap-2 items-center'>

                                    {data?.partnership &&
                                        data?.partnership?.map((item, i) => {

                                            return (
                                                <BallIndicator
                                                    key={i}
                                                    ball={{
                                                        deliveryType: item?.deliveryType,
                                                        totalRuns: item?.runs,
                                                    }}
                                                    isLastBall={item?.lastBall}
                                                />
                                            );
                                        })}

                                </View>

                            </ScrollView>

                        </View>


                        <View
                            className='rounded-md px-14 py-6 gap-2 flex-row items-center justify-between'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >

                            {Boolean(data?.currentRunRate) && (
                                <View className='items-center gap-2'>
                                    <Text className='color-[#808080]'>
                                        Current RR
                                    </Text>
                                    <Text className='text-3xl'>
                                        {data?.currentRunRate}
                                    </Text>
                                </View>
                            )}

                            {Boolean(data?.projectedScore) && (
                                <View className='items-center gap-2'>
                                    <Text className='color-[#808080]'>
                                        Projected Score
                                    </Text>
                                    <Text className='text-3xl'>
                                        {data?.projectedScore}
                                    </Text>
                                </View>
                            )}

                            {Boolean(data?.requiredRunRate) && (
                                <View className='items-center gap-2'>
                                    <Text className='color-[#808080]'>
                                        Required RR
                                    </Text>
                                    <Text className='text-3xl'>
                                        {data?.requiredRunRate}
                                    </Text>
                                </View>
                            )}

                        </View>


                        <View
                            className='rounded-md'
                            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                        >

                            <View className='flex-row justify-between items-center px-4 py-5'>
                                <Text className='text-xl font-semibold'>This over</Text>
                                <Link href={'/'}>
                                    <View className='flex-row items-center gap-2'>
                                        <Text className='color-primary font-semibold'>FULL COMMENTARY</Text>
                                        <Icon
                                            source="arrow-right"
                                            color={'#0088EA'}
                                            size={20}
                                        />
                                    </View>
                                </Link>
                            </View>

                            <View className='px-3 pb-3 gap-3'>

                                {data?.lastOver?.map((item, index) => {                                    
                                    return (
                                        <View key={index} className='gap-3'>
                                            {item?.otherCommentary &&
                                                item?.otherCommentary?.map((item, i) => {
                                                    return <OtherCommentary key={i} commentary={item} />;
                                                })}
                                            <CommentaryRow
                                                key={index}
                                                ballNo={item?.ballNo}
                                                commentary={item?.Commentry}
                                                ball={{
                                                    totalRuns: item?.ball?.runs,
                                                    deliveryType: item?.ball?.deliveryType,
                                                }}
                                            />
                                        </View>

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