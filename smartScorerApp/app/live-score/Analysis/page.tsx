















import VisualiseShotArea from '@/components/VisualiseShotArea';
import { useEffect, useState } from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { Button, Menu } from 'react-native-paper';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';
import { getSocket } from '../socketInstance';

export default function Analysis() {

    let socket = getSocket();

    const screenWidth = Dimensions.get('window').width;

    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);
    const matchId = useSelector((state: RootState) => state.liveScore.id);

    const [manHattanSelectName, setManHattanSelectName] = useState(null);
    const [wagonWheelData, setWagonWheelData] = useState();
    const [wsFilters, setWsFilters] = useState({});

    const [matchType, setMatchType] = useState();
    const [select, setSelect] = useState(false);

    useEffect(() => {
        console.log(wsData);

        if (wsData?.analysis) {

            if (Array.isArray(wsData?.analysis)) return;
            // setData(wsData?.analysis);
            setData(prevVal => ({
                ...prevVal,
                ...wsData?.analysis,
                manhattan: wsData?.manHattan
            }));

            console.log(wsData?.manhattan);

        }
        // wangonWheel
        if (wsData?.wangonWheel) {
            console.log();
            setData(prevVal => ({
                ...prevVal,
                wangonWheel: wsData?.wangonWheel
            }))
        }

    }, [wsData])

    const [labels, setLabels] = useState(['1', '2', '3', '4', '5', '6']);
    const [teamAData, setTeamAData] = useState([4, 6, 2, 10, 5, 8]);
    const [teamBData, setTeamBData] = useState([5, 3, 8, 6, 7, 10]);

    let combined = [];
    let newBarColors = [];
    let newBarLabels = [];

    const [barDataCombined, setBarDataCombined] = useState([]);
    const [barColors, setBarColors] = useState([]);
    const [barLabels, setBarLabels] = useState([]);

    var bat_team = [];

    useEffect(() => {

        if (Array.isArray(data?.manhattan)) {
            setLabels(data.manhattan.map(item => item.over.toString()));

            setTeamAData(
                data.manhattan.map(item =>
                    item.teamA?.r !== undefined ? item.teamA.r : null
                )
            );

            setTeamBData(
                data.manhattan.map(item =>
                    item.teamB?.r !== undefined ? item.teamB.r : null
                )
            );

        }

        if (data?.wangonWheel) {
            setWagonWheelData(data?.wangonWheel);
        }


    }, [data])

    const barData = {
        labels: barLabels,
        datasets: [
            {
                data: barDataCombined,
                colors: barColors,
            },
        ],
    };


    const [lineData, setLineData] = useState({
        // labels: ['1', '2', '3', '4', '5', '6'],
        labels,
        datasets: [
            {
                data: teamAData,
                color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`, // Blue - Team A
                strokeWidth: 2,
            },
            {
                data: teamBData,
                color: (opacity = 1) => `rgba(255, 59, 48, ${opacity})`, // Red - Team B
                strokeWidth: 2,
            },
        ],
        legend: ['Team A', 'Team B'],
    });

    // useEffect(() => {

    //     // if (Array.isArray(teamAData)) {
    //     // console.log(teamAData.length);

    // for (let i = 0; i < teamAData.length; i++) {
    //     barDataCombined.push(teamAData[i]); // Team A
    //     barDataCombined.push(teamBData[i]); // Team B

    //     barColors.push(() => '#007AFF'); // Blue - Team A
    //     barColors.push(() => '#FF3B30'); // Red - Team B

    //     barLabels.push(`${i + 1}A`);
    //     barLabels.push(`${i + 1}B`);
    // }

    // }


    //     setLineData({
    //         // labels: ['1', '2', '3', '4', '5', '6'],
    //         labels,
    //         datasets: [
    //             {
    //                 data: teamAData,
    //                 color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`, // Blue - Team A
    //                 strokeWidth: 2,
    //             },
    //             {
    //                 data: teamBData,
    //                 color: (opacity = 1) => `rgba(255, 59, 48, ${opacity})`, // Red - Team B
    //                 strokeWidth: 2,
    //             },
    //         ],
    //         // legend: ['Team A', 'Team B'],
    //         legend: [data?.teamA?.name, data?.teamB?.name],
    //     })

    // }, [teamAData])

    useEffect(() => {

        combined = [];
        newBarColors = [];
        newBarLabels = [];

        if (Array.isArray(teamAData) && Array.isArray(teamBData)) {

            for (let i = 0; i < teamAData.length; i++) {
                // barDataCombined.push(teamAData[i]); // Team A
                // barDataCombined.push(teamBData[i]); // Team B
                combined.push(teamAData[i]);
                combined.push(teamBData[i]);

                newBarColors.push(() => '#007AFF'); // Blue - Team A
                newBarColors.push(() => '#FF3B30'); // Red - Team B

                newBarLabels.push(`${i + 1}A`);
                newBarLabels.push(`${i + 1}B`);
            }

            setBarDataCombined(combined);
            setBarColors(newBarColors);
            setBarLabels(newBarLabels);

            setLineData({
                labels,
                datasets: [
                    {
                        data: teamAData,
                        color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
                        strokeWidth: 2,
                    },
                    {
                        data: teamBData,
                        color: (opacity = 1) => `rgba(255, 59, 48, ${opacity})`,
                        strokeWidth: 2,
                    },
                ],
                legend: [data?.teamA?.name ?? "Team A", data?.teamB?.name ?? "Team B"],
            });
        }

    }, [teamAData, teamBData]);



    const chartConfig = {
        backgroundColor: '#FFFFFF',
        backgroundGradientFrom: '#FFFFFF',
        backgroundGradientTo: '#FFFFFF',
        decimalPlaces: 0,
        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        barPercentage: 0.5,
        propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#FFFFFF',
        },
    };

    const wormData = generateWorm(data?.manhattan);

    const [visible, setVisible] = useState({
        batTeam: false,
    });

    const openMenu = (id) => {
        setVisible(old => ({
            ...old,
            [id]: true,
        }))
    };

    const closeMenu = (id) => {
        setVisible(old => ({
            ...old,
            [id]: false,
        }))
    };

    // const webSocketFunc = () => {

    //     if (!select) return;

    //     const api_data = JSON.stringify({
    //         api_type: "liveData",
    //         matchId: matchId,
    //         section: "Analysis",
    //         wangonWheel_type: wsFilters.wagonwheelType,
    //         inningId: matchType || '',
    //         // team: wsFiltersRef.current.teamId,
    //         // player: wsFiltersRef.current.playerId
    //         team: wsFilters.teamId,
    //         player: wsFilters.playerId
    //     });

    //     socket.send(api_data);

    // }

    useEffect(() => {
        // const type = typeof matchType != 'object' ? matchType : matchType?.[0]?.inningId;
        console.log(select);

        if (!select) return;
        console.log(matchType);

        const api_data = JSON.stringify({
            api_type: "liveData",
            matchId: matchId,
            section: "Analysis",
            wangonWheel_type: wsFilters.wagonwheelType,
            inningId: matchType || '',
            // team: wsFiltersRef.current.teamId,
            // player: wsFiltersRef.current.playerId
            team: wsFilters.teamId,
            player: wsFilters.playerId
        });

        socket.send(api_data);

    }, [select])

    function manHattanSelect(value) {
        data?.innings.forEach(element => {
            if (element.bat_team == value) {
                setMatchType(element.inningId);
                setManHattanSelectName(value);
                setSelect(true);
            }
        })
    }

    return (

        <View className='gap-4'>

            {wormData?.length > 1 && (
                <View
                    className='rounded-md py-4 items-center'
                    style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                >

                    <Text className='color-primary text-xl font-semibold'>
                        THE WORM
                    </Text>


                    <ScrollView className='w-full' style={{ flex: 1, backgroundColor: 'red' }}>
                        <ScrollView horizontal>
                            <LineChart
                                data={lineData}
                                // width={screenWidth - 28}
                                width={screenWidth - 28}
                                // width={1000}
                                height={250}
                                chartConfig={chartConfig}
                                bezier
                                style={{

                                }}
                            />
                        </ScrollView>
                    </ScrollView>

                </View>
            )}

            {data?.teamA?._id?.$oid && <WagonWheel matchId={matchId} data={data} setWsFilters={setWsFilters} wagonWheelData={wagonWheelData} setSelect={setSelect} />}

            {data?.manhattan?.length > 0 && (

                <View
                    className='rounded-md py-4 items-center'
                    style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
                >

                    <Text className='color-primary text-xl font-semibold'>
                        MANHATTAN
                    </Text>

                    {
                        data?.innings.forEach(element => {
                            bat_team.push(element.bat_team);
                        })
                    }


                    <View style={{ marginTop: 5 }}>

                        <Menu
                            visible={visible.batTeam}
                            onDismiss={() => closeMenu('batTeam')}
                            anchor={
                                <Button
                                    mode="contained"
                                    icon={'chevron-down'}
                                    onPress={() => openMenu('batTeam')}
                                    contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                                >
                                    {manHattanSelectName ? manHattanSelectName : bat_team[0]}
                                </Button>
                            }
                            contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                        >


                            {
                                bat_team && bat_team.map((element, index) => {

                                    return (
                                        <Menu.Item onPress={() => {
                                            manHattanSelect(element);
                                        }}
                                            title={element}
                                        />
                                    )
                                })
                            }

                        </Menu>

                    </View>


                    <ScrollView className='w-full' >
                        <ScrollView horizontal>

                            <BarChart
                                data={barData}
                                width={screenWidth - 28}
                                height={250}
                                chartConfig={chartConfig}
                                verticalLabelRotation={30}
                                style={{
                                    marginVertical: 10,
                                    borderRadius: 16,
                                    marginHorizontal: 16,
                                    backgroundColor: '#FFFFFF',
                                }}
                                withInnerLines
                                fromZero
                                showBarTops
                                segments={4}
                                withCustomBarColorFromData={true}
                                flatColor={true}
                            />

                        </ScrollView>
                    </ScrollView>

                </View>
            )}

        </View>
    )
}


function WagonWheel({ matchId, data, setWsFilters, wagonWheelData, setSelect }) {

    const [ww, setWw] = useState([]);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //   console.log(ww);
    // },[ww])

    const [filters, setFilters] = useState({
        team: null,
        player: null,
        type: "All",
    });

    const [options, setOptions] = useState({
        team: [],
        playerA: [],
        playerB: [],
        type: ["All", "Fours", "Sixes", "Wickets"],
    });


    // on initial load of data
    useEffect(() => {
        setOptions((old) => {
            return {
                ...old,
                team: [data?.teamA, data?.teamB],
                playerA: data?.teamAPlayer,
                playerB: data?.teamBPlayer,
            };
        });

        setFilters((old) => {
            return {
                ...old,
                team: data?.teamA?.default ? data?.teamA : data?.teamB,
                player: data?.teamA?.default
                    ? data?.teamAPlayer[0]
                    : data?.teamBPlayer[0],
            };
        });

    }, []);
    // }, [data?.teamA,data?.teamAPlayer,data?.teamB,data?.teamBPlayer]);


    // useEffect(() => {
    //   if (!(filters.team?._id?.$oid && filters?.player?._id?.$oid)) return;    
    //   // getWagonWheelData(
    //   //   matchId,
    //   //   filters.team?._id?.$oid,
    //   //   filters?.player?._id?.$oid,
    //   //   filters.type,
    //   //   setLoading,
    //   //   setWw
    //   // );    
    //   setWw(wagonWheelData);
    //   // setWsFilters({
    //   //   teamId : filters.team?._id?.$oid,
    //   //   playerId : filters?.player?._id?.$oid,
    //   //   wagonwheelType : filters.type
    //   // })

    //   // console.log(filters?.player);

    //   // setSelect(true);

    // }, [filters?.player?._id?.$oid, filters.team?._id?.$oid, filters.type]);
    // }, [filters?.player?._id?.$oid,filters.team?._id?.$oid,filters.type,matchId,JSON.stringify(filters)]);

    useEffect(() => {
        setWw(wagonWheelData);
    }, [wagonWheelData])


    const [visible, setVisible] = useState({
        team: false,
        player : false,
        type : false
    });

    const openMenu = (id) => {
        setVisible(old => ({
            ...old,
            [id]: true,
        }))
    };

    const closeMenu = (id) => {
        setVisible(old => ({
            ...old,
            [id]: false,
        }))
    };

    useEffect(() => {
        console.log(options);
    }, [options])

    return (

        <View
            className='rounded-md py-4 items-center'
            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
        >

            <Text className='color-primary text-xl font-semibold'>
                WAGON WHEEL
            </Text>

            <View className='gap-2 items-center my-3'>

                <View className='flex-row gap-2'>

                    <Menu
                        visible={visible.team}
                        onDismiss={() => closeMenu('team')}
                        anchor={
                            <Button
                                mode="contained"
                                icon={'chevron-down'}
                                onPress={() => openMenu('team')}
                                contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                            >
                                {/* {filters?.team?.name} */}
                                {filters?.team?.name ?? "Select Team"}
                            </Button>
                        }
                        contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                    >



                        {
                            options.team.map((element, index) => {

                                return (
                                    <Menu.Item
                                        key={element._id?.$oid ?? index}
                                        onPress={() => {
                                            setFilters((old) => {
                                                return {
                                                    ...old,
                                                    player:
                                                        element?._id?.$oid == data?.teamA?._id?.$oid
                                                            ? options.playerA[0]
                                                            : options.playerB[0],
                                                    team: element,
                                                };
                                            })

                                            setWsFilters((old) => {
                                                return {
                                                    ...old,
                                                    teamId: element?._id?.$oid,
                                                }
                                            })

                                            setSelect(true);
                                        }}
                                        // title={element.name}
                                        title={element.name}
                                    />
                                )
                            })
                        }

                    </Menu>

                    <Menu

                        visible={visible.player}
                        onDismiss={() => closeMenu('player')}
                        anchor={
                            <Button
                                mode="contained"
                                icon={'chevron-down'}
                                onPress={() => openMenu('player')}
                                contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                            >
                                {filters?.player?.name}
                            </Button>
                        }
                        contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                    >

                        {
                            (filters?.team?._id?.$oid == data?.teamA?._id?.$oid
                                ? options.playerA
                                : options.playerB)
                                .map((element, index) => {

                                    return (
                                        <Menu.Item onPress={() => {
                                            setFilters((old) => {
                                                return {
                                                    ...old,
                                                    player: element,
                                                };
                                            })
                                            console.log(element);

                                            setWsFilters((old) => {
                                                return {
                                                    ...old,
                                                    playerId: element?._id?.$oid,
                                                }
                                            })

                                            setSelect(true);
                                        }}
                                            title={element.name}
                                        />
                                    )
                                })
                        }

                    </Menu>

                </View>


                <Menu
                    visible={visible.type}
                    onDismiss={() => closeMenu('type')}
                    anchor={
                        <Button
                            mode="contained"
                            icon={'chevron-down'}
                            onPress={() => openMenu('type')}
                            contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                            {filters.type}
                        </Button>
                    }
                    contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                >
                    
                    {
                        options.type.map((element, index) => {
                            return (
                                <Menu.Item onPress={() => {
                                    setFilters((old) => {
                                        return { ...old, type: element };
                                    })

                                    setWsFilters((old) => {
                                        return {
                                            ...old,
                                            wagonwheelType: element
                                        }
                                    })

                                    setSelect(true);
                                }}
                                    title={element}
                                />
                            )
                        })
                    }

                </Menu>

            </View>
            <VisualiseShotArea shots={ww} strokeWidth="1px" legendOn />
        </View>

    );
}

function generateWorm(barData) {
    if (!barData) [];
    let newWorm = [{ over: 0, teamA: { w: 0, r: 0 }, teamB: { w: 0, r: 0 } }];
    if (barData?.length > 0) {
        newWorm.push(barData[0]);
    }

    for (let i = 0; i < barData?.length; i++) {

        if (i == 0) {
            continue;
        }

        newWorm.push({
            over: barData[i].over,
            teamA: barData[i]?.teamA
                ? {
                    w: barData[i].teamA.w,
                    r: newWorm[i].teamA.r + barData[i].teamA.r,
                }
                : {},
            teamB: barData[i]?.teamB
                ? {
                    w: barData[i].teamB.w,
                    r: newWorm[i].teamB.r + barData[i].teamB.r,
                }
                : {},
        });
    }

    return newWorm;
}
