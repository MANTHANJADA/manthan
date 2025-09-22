// import { useLocalSearchParams } from 'expo-router';
// import { Text, View } from 'react-native';

// export default function UserScreen() {
//     const { id } = useLocalSearchParams();

//     return (
//         <View>
//             <Text>User ID: {id}</Text>
//         </View>
//     );
// }


















// import { webSocketUrl } from '@/api';
// import { useFocusEffect } from '@react-navigation/native';
// import { Link, useLocalSearchParams } from 'expo-router';
// import * as React from 'react';
// import { useCallback, useEffect, useRef, useState } from 'react';
// import { Text, useWindowDimensions, View } from 'react-native';
// import { ScrollView } from 'react-native-gesture-handler';
// import { TabBar, TabView } from 'react-native-tab-view';
// import Analysis from './Analysis/page';
// import Commentary from './Commentary/page';
// import CommonScorecard from './CommonScorecard';
// import CurrentOverCard from './CurrentOverCard';
// import Gallary from './Gallary/page';
// import Heros from './Heros/page';
// import Info from './Info/page';
// import Live from './Live/page';
// import LiveStreamCard from './LiveStreamCard';
// import Mvp from './Mvp/page';
// import Scorecard from './Scorecard/page';
// import Teams from './Teams/page';

// const FirstRoute = () => (
//     <View style={{ flex: 1, backgroundColor: '#ff4081', justifyContent: 'center', alignItems: 'center' }}>
//         <Text>First Tab Content</Text>
//         <Link href={'/users/[56565]'}>
//             <Text>Text</Text>
//         </Link>
//     </View>
// );

// const SecondRoute = () => (
//     <View style={{ flex: 1, backgroundColor: '#673ab7', justifyContent: 'center', alignItems: 'center' }}>
//         <Text>Second Tab Content</Text>
//     </View>
// );

// export default function MyTabs() {

//     const layout = useWindowDimensions();

//     const { id } = useLocalSearchParams();

//     const [socket, setSocket] = useState<any>();
//     const [section, setSection] = useState('Live');
//     const [lastBall, setLastBall] = useState("0");
//     const [wsData, setWsData] = useState<any>();
//     const [innings, setInnings] = useState();

//     const [liveViewer, setLiveViewer] = useState(0);
//     const [totalViews, setTotalViews] = useState(0);
//     const [liveStream, setLiveStream] = useState();
//     const [matchData, setMatchData] = useState(null);
//     const [currShot, setCurrShot] = useState(null);

//     const [currBall, setCurrBall] = useState("0");

//     useEffect(() => {
//         setCurrBall(lastBall);
//     }, [lastBall]);

//     const [index, setIndex] = useState(1);
//     const [routes] = useState([
//         { key: 'info', title: 'Info' },
//         { key: 'live', title: 'Live' },
//         { key: 'scorecard', title: 'Scorecard' },
//         { key: 'commentary', title: 'Commentary' },
//         { key: 'analysis', title: 'Analysis' },
//         { key: 'heros', title: 'Heros' },
//         { key: 'mvp', title: 'MVP' },
//         { key: 'teams', title: 'Teams' },
//         { key: 'gallary', title: 'Gallary' },
//     ]);

//     const routeSectionMap: any = {
//         info: 'Info',
//         live: 'Live',
//         scorecard: 'Scorecard',
//         commentary: 'Commentary',
//         analysis: 'Analysis',
//         heros: 'Hero',
//         mvp: 'Mvp',
//         teams: 'Teams',
//         gallary: 'Gallary',
//     };

//     const wsRef = useRef<WebSocket | null>(null);

//     useFocusEffect(
//         useCallback(() => {
//             const ws = new WebSocket(webSocketUrl);
//             wsRef.current = ws;

//             const api_data = JSON.stringify({
//                 api_type: "liveData",
//                 matchId: id,
//                 // section: 'Live',
//                 section: section,
//                 ballNo: lastBall,
//             });

//             ws.onopen = () => {
//                 setSocket(ws);
//                 ws.send(api_data);
//             };

//             ws.onmessage = (event) => {

//                 const data = JSON.parse(event.data);

//                 if (data?.status_code === 200) {
//                     data?.liveViewer && setLiveViewer(data?.liveViewer);
//                     data?.totalViews && setTotalViews(data?.totalViews);

//                     if (data?.fullScore) {
//                         setLiveStream(data?.fullScore?.liveStreaming);
//                         setMatchData(data?.fullScore);
//                         setLastBall(data?.fullScore?.currentBall);
//                     }

//                     // console.log('-------------------');
//                     // console.log(data);


//                     if (data?.liveBall) {

//                         if (!Array.isArray(data?.liveBall)) {
//                             if (data?.liveBall?.ballLocation?.x) {
//                                 setCurrShot({
//                                     location: { ...data?.liveBall?.ballLocation },
//                                     ...data?.liveBall?.ball,
//                                     commentry: data?.liveBall?.Commentary,
//                                 });
//                             } else {
//                                 setCurrShot({ commentry: data?.liveBall?.Commentary });
//                             }
//                         }

//                     }
//                 }


//                 if (!data?.type && data?.status_code === 200) {

//                     if (Array.isArray(data?.liveBall)) {
//                         setWsData(data);
//                     }

//                 }

//             };

//             ws.onerror = (error) => {
//                 console.error("WebSocket error:", error);
//             };

//             ws.onclose = () => {
//                 console.log("Disconnected from WebSocket server");
//                 setWsData(null);
//                 // setIndex(1);
//             };

//             return () => {
//                 try {
//                     ws.send(JSON.stringify({ api_type: "close", matchId: id }));
//                     ws.close();
//                     setWsData(null);
//                     // setIndex(1);
//                     console.log("WebSocket connection closed in useFocusEffect cleanup");
//                 } catch (err) {
//                     console.log("Error while closing socket:", err);
//                 }
//             };
//         }, [id])
//     );

//     const [filters, setFilters] = useState({
//         team: '',
//         inningId: '',
//         commentry_type: "Full Commentary",
//     });

//     const webSocketFunc = (inningId, commentry_type) => {

//         const api_data = JSON.stringify({
//             api_type: "liveData",
//             matchId: id,
//             section: "Commentary",
//             commentry_type: commentry_type,
//             inningId: inningId
//         });

//         socket.send(api_data);



//         socket.onmessage = (event) => {
//             const data = JSON.parse(event.data);
//             console.log('inside third useEffect');

//             try {

//                 if (data?.status_code === 200) {
//                     data?.liveViewer && setLiveViewer(data?.liveViewer);
//                     data?.totalViews && setTotalViews(data?.totalViews);
//                 }

//                 if (!data?.type) {


//                     if (data?.liveBall) {
//                         if (!Array.isArray(data?.liveBall)) {
//                             console.log('inside condition socket');
//                             return;
//                         }
//                     }

//                     if (data?.status_code == 200) {

//                         if (Array.isArray(data?.liveBall)) {
//                             setWsData(data);
//                         }

//                         if (data?.fullScore) {
//                             setLiveStream(data?.fullScore?.liveStreaming);
//                             setMatchData(data?.fullScore);
//                             setLastBall(data?.fullScore?.currentBall);
//                         }

//                         if (data?.liveBall) {

//                             if (!Array.isArray(data?.liveBall)) {
//                                 if (data?.liveBall?.ballLocation?.x) {
//                                     setCurrShot({
//                                         location: { ...data?.liveBall?.ballLocation },
//                                         ...data?.liveBall?.ball,
//                                         commentry: data?.liveBall?.Commentary,
//                                     });
//                                 } else {
//                                     setCurrShot({ commentry: data?.liveBall?.Commentary });
//                                 }
//                             }

//                         }

//                     }
//                 }
//             } catch {

//             }
//         }
//     }


//     useEffect(() => {

//         if (!socket) return;

//         // if (index == 3) return;

//         const api_data = JSON.stringify({
//             api_type: "liveData",
//             matchId: id,
//             section: section,
//             // section: 'Live',
//         });

//         // if(index != 3) {
//         //     socket.send(api_data);
//         // }

//         socket.send(api_data);

//         socket.onmessage = (event) => {
//             const data = JSON.parse(event.data);
//             console.log('inside second useEffect');


//             try {

//                 if (!data?.type) {

//                     if (data?.liveBall) {
//                         if (!Array.isArray(data?.liveBall)) {
//                             console.log('inside condition main ws');
//                             return;
//                         }
//                     }

//                     if (data?.status_code == 200) {

//                         // if (!data?.liveBall) {
//                         //     setWsData(data);
//                         // }

//                         if (data?.fullScore) {
//                             // if (data?.commentary) {
//                             setLiveStream(data?.fullScore?.liveStreaming);
//                             setInnings(data?.fullScore?.innings);
//                             setMatchData(data?.fullScore);
//                             setLastBall(data?.fullScore?.currentBall);
//                             // const commentaryPageData = wsData?.commentary;
//                             // const innings = data?.commentary?.innings;
//                             const innings = data?.fullScore?.innings;

//                             const inningData = innings.map((data) => `${data?.bat_team}`);
//                             const inningIdData = innings.map((data) => data?.inningId);
//                             const teamData = inningData[inningData.length - 1];

//                             const inningIdDataLast = inningIdData[inningIdData.length - 1];

//                             setFilters({
//                                 team: teamData || '',
//                                 inningId: inningIdDataLast || '',
//                                 commentry_type: "Full Commentary",
//                             });
//                         }

//                         if (data?.liveBall) {

//                             if (!Array.isArray(data?.liveBall)) {
//                                 if (data?.liveBall?.ballLocation?.x) {
//                                     setCurrShot({
//                                         location: { ...data?.liveBall?.ballLocation },
//                                         ...data?.liveBall?.ball,
//                                         commentry: data?.liveBall?.Commentary,
//                                     });
//                                 } else {
//                                     setCurrShot({ commentry: data?.liveBall?.Commentary });
//                                 }
//                             }

//                         }

//                     }

//                 }

//             } catch {

//             }
//         }



//         // }, [section, index])
//     }, [index])

//     // const CommonBottomView = () => {
//     //     return (
//     //         <View className='gap-4 pb-4 px-4'>
//     //             <LiveStreamCard />
//     //             <CurrentOverCard />
//     //         </View>
//     //     )
//     // }


//     function sendDataAndGetData(currBall) {
//         console.log(currBall);

//         // setLoading(true);

//         try {

//             const socketData = JSON.stringify({
//                 api_type: 'liveBall',
//                 matchId: id,
//                 ballNo: currBall,
//             });

//             socket.send(socketData);

//             // setLoading(false);

//         } catch (error) {

//             // setLoading(false);
//             // console.error(error);
//             // enqueueSnackbar("Something went wrong, refresh the page.", {
//             //     variant: "error",
//             // });

//         }

//     }

//     const MemoizedLiveStreamCard = React.memo(LiveStreamCard);
//     const MemoizedCurrentOverCard = React.memo(CurrentOverCard);

//     // const BottomCards = React.useMemo(() => {
//     //     return (
//     //         <View className='gap-4 pb-10'>
//     //             <MemoizedLiveStreamCard
//     //                 liveViewer={liveViewer}
//     //                 totalViews={totalViews}
//     //                 liveStream={liveStream}
//     //                 liveStreaming={matchData?.liveStreaming}
//     //             />
//     //             <MemoizedCurrentOverCard
//     //                 id={id}
//     //                 lastBall={lastBall}
//     //                 cShot={currShot}
//     //                 socket={socket}
//     //                 currBall={currBall}
//     //                 setCurrBall={setCurrBall}
//     //             />
//     //         </View>
//     //     );
//     // }, [liveViewer, totalViews, liveStream, matchData?.liveStreaming, sendDataAndGetData]);

//     const BottomCards = () => {
//         return (
//             <View className='gap-4 pb-10'>
//                 <LiveStreamCard
//                     liveViewer={liveViewer}
//                     totalViews={totalViews}
//                     liveStream={liveStream}
//                     liveStreaming={matchData?.liveStreaming}
//                 />
//                 <CurrentOverCard
//                     id={id}
//                     lastBall={lastBall}
//                     cShot={currShot}
//                     socket={socket}
//                     currBall={currBall}
//                     setCurrBall={setCurrBall}
//                 />
//             </View>
//         );
//     }



//     const Screen = ({ ScreenCompo }: any) => {
//         return (
//             <ScrollView className='p-4'>

//                 <View className='pb-4'>
//                     {/* <ScreenCompo socket={socket} wsData={wsData} setSection={setSection}/> */}
//                     {
//                         index == 3 ? (
//                             // <Commentary wsData={wsData} innings={innings} socket={socket} id={id} />
//                             <Commentary
//                                 wsData={wsData}
//                                 socket={socket}
//                                 id={id}
//                                 filters={filters}
//                                 setFilters={setFilters}
//                                 webSocketFunc={webSocketFunc} />
//                         ) : (
//                             <ScreenCompo wsData={wsData} {...(index === 3 ? { innings } : {})} />
//                         )
//                     }
//                 </View>

//                 {/* <View className='gap-4 pb-10'> */}
//                 {/* <LiveStreamCard /> */}

//                 {/* <LiveStreamCard liveViewer={liveViewer} totalViews={totalViews} liveStream={liveStream} liveStreaming={matchData?.liveStreaming} /> */}

//                 {/* <CurrentOverCard id={id} /> */}
//                 {/* <CurrentOverCard id={id} lastBall={lastBall} socket={socket} cShot={currShot} currBall={currBall} setCurrBall={setCurrBall} /> */}
//                 {/* <CurrentOverCard lastBall={lastBall} cShot={currShot} currBall={currBall} setCurrBall={setCurrBall} /> */}
//                 {/* <CurrentOverCard id={id} lastBall={lastBall} cShot={currShot} wsData={wsData} socket={socket} currBall={currBall} setCurrBall={setCurrBall} /> */}

//                 {/* <CurrentOverCard id={id} lastBall={lastBall} cShot={currShot} wsData={wsData} socket={socket} currBall={currBall} setCurrBall={setCurrBall} /> */}
//                 {/* <CurrentOverCard sendDataAndGetData={sendDataAndGetData} />
//                 </View> */}

//                 {/* {BottomCards} */}
//                 <BottomCards />
//             </ScrollView>
//         )
//     }

//     // const renderScene = ({ route }) => {
//     //     switch (route.key) {
//     //         case 'info':
//     //             return <Screen ScreenCompo={Info} />;
//     //         case 'live':
//     //             return <Screen ScreenCompo={Live} />;
//     //         case 'scorecard':
//     //             return <Screen ScreenCompo={Scorecard} />;
//     //         case 'commentary':
//     //             return <Screen ScreenCompo={Commentary} />;
//     //         case 'analysis':
//     //             return <Screen ScreenCompo={Analysis} />;
//     //         case 'heros':
//     //             return <Screen ScreenCompo={Heros} />;
//     //         case 'mvp':
//     //             return <Screen ScreenCompo={Mvp} />;
//     //         case 'teams':
//     //             return <Screen ScreenCompo={Teams} />;
//     //         case 'gallary':
//     //             return <Screen ScreenCompo={Gallary} />;
//     //         // default:
//     //         //     return <SecondRoute />;
//     //     }
//     // };

//     const renderScene = React.useMemo(() => {
//         return ({ route }) => {
//             switch (route.key) {
//                 case 'info':
//                     return <Screen ScreenCompo={Info} />;
//                 case 'live':
//                     return <Screen ScreenCompo={Live} />;
//                 case 'scorecard':
//                     return <Screen ScreenCompo={Scorecard} />;
//                 case 'commentary':
//                     return <Screen ScreenCompo={Commentary} />;
//                 case 'analysis':
//                     return <Screen ScreenCompo={Analysis} />;
//                 case 'heros':
//                     return <Screen ScreenCompo={Heros} />;
//                 case 'mvp':
//                     return <Screen ScreenCompo={Mvp} />;
//                 case 'teams':
//                     return <Screen ScreenCompo={Teams} />;
//                 case 'gallary':
//                     return <Screen ScreenCompo={Gallary} />;
//             }
//         };
//     }, [wsData, index]); // only include deps if needed


//     return (
//         // <ScrollView className='flex-1 bg-white' style={{ flex: 1 }}>
//         <View className='flex-1 bg-white' style={{ flex: 1 }}>

//             <CommonScorecard wsData={wsData} />

//             {/* <View>
//                 <Text>User ID: {id}</Text>
//             </View> */}

//             {/* TabView section */}
//             <View className='gap-4 flex-1' style={{ flex: 1 }}>

//                 <View className='flex-1' style={{ flex: 1 }}>

//                     <TabView
//                         navigationState={{ index, routes }}
//                         renderScene={renderScene}
//                         // onIndexChange={setIndex}
//                         onIndexChange={(newIndex) => {
//                             setIndex(newIndex);
//                             setSection(routeSectionMap[routes[newIndex].key] || 'Live');
//                         }}
//                         initialLayout={{ width: layout.width }}
//                         // style={{ height: layout.height }}
//                         style={{ height: layout.height, flex: 1 }}
//                         renderTabBar={props => (
//                             <TabBar
//                                 {...props}
//                                 scrollEnabled
//                                 activeColor={'#0088EA'}
//                                 inactiveColor={'#666874'}
//                                 indicatorStyle={{ backgroundColor: '#0088EA' }}
//                                 style={{ backgroundColor: '#FFFFFF' }}
//                                 tabStyle={{ width: 100, padding: 0 }} // adjust this width to fit your design
//                                 labelStyle={{ fontSize: 12 }}
//                             />
//                         )}
//                     />

//                 </View>

//                 {/* Optional content after tabs */}
//                 {/* <View style={{ padding: 16, backgroundColor: '#ddd', height: 600 }}>
//                 <Text style={{ fontSize: 24, fontWeight: 'bold' }}>More content below</Text>
//             </View> */}

//                 {/* <View className='gap-4 pb-4 px-4'>
//                     <LiveStreamCard />
//                     <CurrentOverCard />
//                 </View> */}

//             </View>
//         </View>
//         // </ScrollView>
//     );
// }


















import { webSocketUrl } from '@/api';
import { AppDispatch } from '@/reduxtoolkit/store';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { TabBar, TabView } from 'react-native-tab-view';
import Analysis from './Analysis/page';
import Commentary from './Commentary/page';
import CommonScorecard from './CommonScorecard';
import CurrentOverCard from './CurrentOverCard';
import Gallary from './Gallary/page';
import Heros from './Heros/page';
import Info from './Info/page';
import Live from './Live/page';
import LiveStreamCard from './LiveStreamCard';
import Mvp from './Mvp/page';
import Scorecard from './Scorecard/page';
import Summary from './Summary/page';
import Teams from './Teams/page';

import { setCurrBall, setId, setRawMessage } from '@/reduxtoolkit/features/liveScore/liveScoreSlice';
import { useDispatch } from 'react-redux';
import { getSocket, setSocket } from './socketInstance';

export default function MyTabs() {

    const layout = useWindowDimensions();

    const wsRef = useRef<WebSocket | null>(null);
    const dispatch = useDispatch<AppDispatch>();

    const { id } = useLocalSearchParams();

    const socket = getSocket();
    const [section, setSection] = useState('Live');
    const [lastBall, setLastBall] = useState("0");

    const [index, setIndex] = useState(1);

    // useFocusEffect(
    //     useCallback(() => {
    //         setIndex(1);
    //     }, [])
    // );

    // useEffect(() => {
    //     setIndex(1);
    // }, [])


    const [routes, setRoutes] = useState([
        { key: 'info', title: 'Info' },
        { key: 'live', title: 'Live' },
        { key: 'scorecard', title: 'Scorecard' },
        { key: 'commentary', title: 'Commentary' },
        { key: 'analysis', title: 'Analysis' },
        { key: 'heros', title: 'Heros' },
        { key: 'mvp', title: 'MVP' },
        { key: 'teams', title: 'Teams' },
        { key: 'gallary', title: 'Gallary' },
    ]);

    const routeSectionMap: any = {
        info: 'Info',
        summary: 'Summary',
        live: 'Live',
        scorecard: 'Scorecard',
        commentary: 'Commentary',
        analysis: 'Analysis',
        heros: 'Hero',
        mvp: 'Mvp',
        teams: 'Teams',
        gallary: 'Gallary',
    };


    useFocusEffect(
        useCallback(() => {
            const ws = new WebSocket(webSocketUrl);
            wsRef.current = ws;
            setSocket(ws);
            dispatch(setId(id));

            const api_data = JSON.stringify({
                api_type: "liveData",
                matchId: id,
                // section: 'Live',
                section: section,
                ballNo: lastBall,
            });

            ws.onopen = () => {
                setSocket(ws);
                ws.send(api_data);
            };

            ws.onmessage = (event) => {

                const data = JSON.parse(event.data);
                console.log(data);

                if (!data?.type) {
                    dispatch(setRawMessage(data));

                    if (data?.fullScore) {

                        if (!Array.isArray(data?.fullScore)) {
                            dispatch(setCurrBall(data?.fullScore?.currentBall));
                            setRoutes(getTabs(data?.fullScore?.matchStatus));
                        }

                    }
                }
            };

            ws.onerror = (error) => {
                console.error("WebSocket error:", error);
            };

            ws.onclose = () => {
                console.log("Disconnected from WebSocket server");
                dispatch(setRawMessage(null));
            };

            return () => {
                try {
                    ws.send(JSON.stringify({ api_type: "close", matchId: id }));
                    dispatch(setRawMessage(null));
                    ws.close();
                    console.log("WebSocket connection closed in useFocusEffect cleanup");
                } catch (err) {
                    console.log("Error while closing socket:", err);
                }
            };
        }, [dispatch, id])
    );

    useEffect(() => {

        if (!socket) return;

        const api_data = JSON.stringify({
            api_type: "liveData",
            matchId: id,
            section: section,
        });

        socket.send(api_data);

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log(data);
            try {

                if (!data?.type) {
                    dispatch(setRawMessage(data));
                }

            } catch {

            }
        }

    }, [index])

    const BottomCards = () => {

        return (
            <View className='gap-4 pb-10'>
                <LiveStreamCard />
                <CurrentOverCard />
            </View>
        );
    }



    const Screen = ({ ScreenCompo }: any) => {
        return (
            <ScrollView className='p-4'>

                <View className='pb-4'>
                    <ScreenCompo />
                </View>

                <BottomCards />
            </ScrollView>
        )
    }

    const renderScene = React.useMemo(() => {
        return ({ route }) => {
            switch (route.key) {
                case 'info':
                    return <Screen ScreenCompo={Info} />;
                case 'summary':
                    return <Screen ScreenCompo={Summary} />;
                case 'live':
                    return <Screen ScreenCompo={Live} />;
                case 'scorecard':
                    return <Screen ScreenCompo={Scorecard} />;
                case 'commentary':
                    return <Screen ScreenCompo={Commentary} />;
                case 'analysis':
                    return <Screen ScreenCompo={Analysis} />;
                case 'heros':
                    return <Screen ScreenCompo={Heros} />;
                case 'mvp':
                    return <Screen ScreenCompo={Mvp} />;
                case 'teams':
                    return <Screen ScreenCompo={Teams} />;
                case 'gallary':
                    return <Screen ScreenCompo={Gallary} />;
            }
        };
    }, [index]);


    return (
        <View className='flex-1 bg-white' style={{ flex: 1 }}>

            <CommonScorecard />

            <View className='gap-4 flex-1' style={{ flex: 1 }}>

                <View className='flex-1' style={{ flex: 1 }}>

                    <TabView
                        navigationState={{ index, routes }}
                        renderScene={renderScene}
                        onIndexChange={(newIndex) => {
                            console.log(newIndex);
                            setIndex(newIndex);
                            setSection(routeSectionMap[routes[newIndex].key]);
                            console.log(routes);
                            console.log(routeSectionMap[routes[newIndex].key]);

                        }}
                        initialLayout={{ width: layout.width }}
                        style={{ height: layout.height, flex: 1 }}
                        renderTabBar={props => (
                            <TabBar
                                {...props}
                                scrollEnabled
                                activeColor={'#0088EA'}
                                inactiveColor={'#666874'}
                                indicatorStyle={{ backgroundColor: '#0088EA' }}
                                style={{ backgroundColor: '#FFFFFF' }}
                                tabStyle={{ width: 100, padding: 0 }} // adjust this width to fit your design
                                labelStyle={{ fontSize: 12 }}
                            />
                        )}
                    />

                </View>

            </View>
        </View>
    );
}


function getTabs(sts) {
    if (sts == "upcoming")
        return [
            { key: 'info', title: 'Info' },
            { key: 'teams', title: 'Teams' },
        ]
    else if (sts == "live")
        return [
            { key: 'info', title: 'Info' },
            { key: 'live', title: 'Live' },
            { key: 'scorecard', title: 'Scorecard' },
            { key: 'commentary', title: 'Commentary' },
            { key: 'analysis', title: 'Analysis' },
            { key: 'heros', title: 'Heros' },
            { key: 'mvp', title: 'MVP' },
            { key: 'teams', title: 'Teams' },
            { key: 'gallary', title: 'Gallary' },
        ];
    else if (sts == "past")
        return [
            { key: 'info', title: 'Info' },
            { key: 'summary', title: 'Summary' },
            { key: 'scorecard', title: 'Scorecard' },
            { key: 'commentary', title: 'Commentary' },
            { key: 'analysis', title: 'Analysis' },
            { key: 'heros', title: 'Heros' },
            { key: 'mvp', title: 'MVP' },
            { key: 'teams', title: 'Teams' },
            { key: 'gallary', title: 'Gallary' },
        ];
    else
        return [
            { key: 'info', title: 'Info' },
            { key: 'teams', title: 'Teams' },
        ];
}