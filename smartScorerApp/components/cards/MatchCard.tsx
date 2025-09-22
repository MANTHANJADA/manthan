import dayjs from 'dayjs';
import { router } from 'expo-router';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { Avatar, Card, IconButton } from 'react-native-paper';
import leatherBallIcon from '../../assets/images/leatherBallIcon.png';
import otherBallIcon from '../../assets/images/otherBallIcon.png';
import tennisBallIcon from '../../assets/images/tennisBallIcon.png';

const LeftContent = props => <Avatar.Icon {...props} icon="folder" />

export default function MatchCard({ teamData }: any) {
    // console.log(teamData);
    // console.log(teamData?._id?.['$oid']);
    

    const blinkAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(blinkAnim, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(blinkAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);


    const getColor = () => {
        if (teamData?.matchStatus === "live") {
            return teamData?.currentBatting === "teamA" ? "#387ADF" : "#333333";
        } else if (teamData?.matchStatus === "past") {
            return teamData?.winningTeam === "teamA" ? "#387ADF" : "#333333";
        } else {
            return "#333333";
        }
    };


    const ballType = {
        tennis: tennisBallIcon,
        leather: leatherBallIcon,
        other: otherBallIcon,
    };

    return (

        <Card 
            className='w-full bg-white'
            style={{ backgroundColor: '#ffffff' }}
            // onPress={() => router.push(`/live-score/${teamData?._id?.['$oid']}`)}
            onPress={() => router.push(`/scorer-page/${teamData?._id?.['$oid']}`)}
        >

            <View className='w-full border-b border-[#dcdcdc] py-2 px-4'>

                <View className='flex-row gap-4'>

                    <Text className='text-lg font-medium'>
                        {/* Individual Match */}
                        {teamData?.torName}
                    </Text>

                    <Text className='text-lg font-medium color-[#666666]'>
                        {/* (10 Overs) */}
                        ({teamData?.noOfOvers})
                    </Text>

                </View>

                <View className='flex-row gap-4'>

                    <Text className='text-lg font-medium color-[#387AE0]'>
                        {/* May 14, 2025 */}
                        {dayjs(teamData?.dateTime).format("MMMM D, YYYY")}
                    </Text>

                    {
                        teamData?.round && (
                            <Text className='text-lg font-medium color-[#387AE0]'>
                                {teamData?.round}
                            </Text>
                        )
                    }

                    {

                        teamData?.matchStatus == "live" && (
                            <View className='flex-row items-center'>
                                <Animated.View style={{
                                    width: 7,
                                    height: 7,
                                    borderRadius: 5,
                                    backgroundColor: '#BF3131',
                                    marginRight: 6,
                                    opacity: blinkAnim
                                }} />


                                <Text className='text-lg font-medium color-[#BF3131]'>
                                    Live
                                </Text>

                            </View>
                        )

                    }

                    {
                        teamData?.matchStatus != "live" && (
                            <View
                                className=' px-2 rounded-2xl'
                                style={{
                                    // backgroundColor : '#F1B40C'
                                    backgroundColor: teamData?.matchStatus == 'past' ? '#F1B40C' : '#387ADF'
                                }}
                            >
                                <Text className='color-white'>
                                    {teamData?.matchStatus}
                                </Text>
                            </View>
                        )
                    }


                </View>

            </View>

            <View className='px-6 py-4 gap-4'>

                <View className='flex-row items-center gap-6'>
                    <Avatar.Image
                        size={50}
                        // source={{ uri: 'https://www.smartscorer.com/backend/profile/teams_profile/5P3eEqWFb9Bw0Dm_682ed2417252f.png' }}
                        source={{ uri: teamData?.teamAProfile || "" }}
                    />

                    <View>

                        <Text
                            className="text-lg font-medium capitalize"
                            style={{
                                color:
                                    teamData?.matchStatus === "live"
                                        ? teamData?.currentBatting === "teamA"
                                            ? "#387ADF"
                                            : "#333333"
                                        : teamData?.matchStatus === "past"
                                            ? teamData?.winningTeam === "teamA"
                                                ? "#387ADF"
                                                : "#333333"
                                            : "#333333",
                            }}
                        >
                            {teamData?.teamA}
                        </Text>

                        {/* <Text
                            className='text-lg font-medium capitalize'
                            style={{ color: getColor() }}
                        >
                            {teamData?.teamA}
                        </Text> */}

                        {
                            teamData?.firstinning && (
                                <Text className='text-md font-medium'>
                                    {/* 21/1 (2.1) */}
                                    {teamData?.firstinning}
                                </Text>
                            )
                        }

                    </View>
                </View>

                <View className='flex-row items-center gap-6'>
                    <Avatar.Image
                        size={50}
                        // source={{ uri: 'https://www.smartscorer.com/backend/profile/teams_profile/PEwAys0Grtp1Uax_682ed12898266.png' }}
                        source={{ uri: teamData?.teamBProfile || "" }}
                    />
                    <View>
                        <Text
                            className='text-lg font-medium capitalize'
                            style={{
                                color: teamData.matchStatus === "live"
                                    ? teamData?.currentBatting === "teamB"
                                        ? "#387ADF"
                                        : "#333333"
                                    : teamData.matchStatus === "past"
                                        ? teamData?.winningTeam === "teamB"
                                            ? "#387ADF"
                                            : "#333333"
                                        : "#333333",
                            }}
                        >
                            {/* delhi capitals */}
                            {teamData?.teamB}
                        </Text>

                        {
                            teamData?.secondinning && (
                                <Text className='text-md font-medium'>
                                    {/* Yet To Bat */}
                                    {teamData?.secondinning}
                                </Text>
                            )
                        }
                    </View>
                </View>

                <View className='w-full'>
                    <Text className='text-lg font-medium color-[#387AE0] text-center w-full'>
                        {/* sunrisers hyderabad Won the toss and elected to bat */}
                        {teamData?.matchStatus == "upcoming"
                            ? teamData?.matchInfo +
                            " " +
                            dayjs(teamData?.dateTime).format("MMM D, YYYY") +
                            " " +
                            dayjs(teamData?.dateTime).format("h:mm A")
                            : teamData?.matchInfo}
                    </Text>
                </View>

            </View>

            <View className='w-full border-t border-[#dcdcdc] px-4 py-1 flex-row justify-between'>

                <View className='gap-3 flex-row items-center'>
                    <Avatar.Image
                        size={28}
                        // source={{ uri: 'https://www.smartscorer.com/_next/static/media/leather-ball.33f83a01.svg' }}
                        // source={{ uri: ballType[teamData?.ballType] }}
                        source={ballType[teamData?.ballType]}
                    />

                    <Text className='text-lg font-medium color-[#666666] uppercase'>
                        {/* surat */}
                        {teamData?.cityName}
                    </Text>
                </View>

                <View className='flex-row items-center'>

                    <IconButton
                        icon="map-marker"
                        // iconColor={MD3Colors.error50}
                        size={25}
                        style={{ margin: 0 }}
                        onPress={() => console.log('Pressed')}
                    />

                    <IconButton
                        icon="share-variant"
                        // iconColor={MD3Colors.error50}
                        size={25}
                        onPress={() => console.log('Pressed')}
                        style={{ margin: 0 }}
                    />

                </View>

            </View>

        </Card>

    )

}

