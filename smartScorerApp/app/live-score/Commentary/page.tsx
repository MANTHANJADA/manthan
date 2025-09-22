import { DisplayOverCommentary, OtherCommentary } from '@/components/CommentaryRow';
import { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { Button, Menu } from 'react-native-paper';

import { setFilters } from '@/reduxtoolkit/features/liveScore/liveScoreSlice';
import { AppDispatch, RootState } from '@/reduxtoolkit/store';
import { useDispatch, useSelector } from 'react-redux';
import { getSocket } from '../socketInstance';

// export default function Commentary({ wsData, innings, socket, id }: any) {
export default function Commentary() {
    // console.log(innings);

    const dispatch = useDispatch<AppDispatch>();

    let socket = getSocket();
    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);
    const id = useSelector((state: RootState) => state.liveScore.id);
    const filters = useSelector((state: RootState) => state.liveScore.filters);

    const [visible, setVisible] = useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const [commentaryTypeVisible, setCommentaryTypeVisible] = useState(false);
    const commentaryTypeOpenMenu = () => setCommentaryTypeVisible(true);
    const commentaryTypeCloseMenu = () => setCommentaryTypeVisible(false);

    const [inningData, setInningData] = useState<any>();
    const [inningIdData, setInningIdData] = useState<any>();

    // const inningData = commentaryPageData && innings.map((data) => `${data?.bat_team}`);
    // const inningIdData = commentaryPageData && innings.map((data) => data?.inningId);
    // const teamData = commentaryPageData && inningData[inningData.length - 1];

    // const inningIdDataLast = commentaryPageData && inningIdData[inningIdData.length - 1];

    // const [filters, setFilters] = useState({
    //     team: '',
    //     inningId: '',
    //     commentry_type: "Full Commentary",
    // });

    const [options, setOptions] = useState({
        team: '',
        inningId: '',
        type: ["Full Commentary", "Wickets", "Boundaries"],
    });

    const [data, setData] = useState(null);

    useEffect(() => {
        if (wsData?.commentary) {
            if (Array.isArray(wsData?.commentary)) return;
            setData(wsData?.commentary);

            const commentaryPageData = wsData?.commentary;
            const innings = wsData?.commentary?.innings;

            const inningData = commentaryPageData && innings.map((data) => `${data?.bat_team}`);
            const inningIdData = commentaryPageData && innings.map((data) => data?.inningId);

            // setFilters({
            //     team: teamData || '',
            //     inningId: inningIdDataLast || '',
            //     commentry_type: "Full Commentary",
            // });

            setOptions({
                team: inningData,
                inningId: inningIdData,
                type: ["Full Commentary", "Wickets", "Boundaries"],
            })

            setInningData(commentaryPageData && innings.map((data) => `${data?.bat_team}`));
            setInningIdData(commentaryPageData && innings.map((data) => data?.inningId));
        }
    }, [wsData])


    const webSocketFunc = (inningId, commentry_type) => {

        const api_data = JSON.stringify({
            api_type: "liveData",
            matchId: id,
            section: "Commentary",
            commentry_type: commentry_type,
            inningId: inningId
        });

        socket.send(api_data);


        // socket.onmessage = (event) => {
        //     const data = JSON.parse(event.data);
        //     console.log('inside third useEffect');

        //     try {

        //         if (data?.status_code === 200) {
        //             data?.liveViewer && setLiveViewer(data?.liveViewer);
        //             data?.totalViews && setTotalViews(data?.totalViews);
        //         }

        //         if (!data?.type) {


        //             if (data?.liveBall) {
        //                 if (!Array.isArray(data?.liveBall)) {
        //                     console.log('inside condition socket');
        //                     return;
        //                 }
        //             }

        //             if (data?.status_code == 200) {

        //                 if (Array.isArray(data?.liveBall)) {
        //                     setWsData(data);
        //                 }

        //                 if (data?.fullScore) {
        //                     setLiveStream(data?.fullScore?.liveStreaming);
        //                     setMatchData(data?.fullScore);
        //                     setLastBall(data?.fullScore?.currentBall);
        //                 }

        //                 if (data?.liveBall) {

        //                     if (!Array.isArray(data?.liveBall)) {
        //                         if (data?.liveBall?.ballLocation?.x) {
        //                             setCurrShot({
        //                                 location: { ...data?.liveBall?.ballLocation },
        //                                 ...data?.liveBall?.ball,
        //                                 commentry: data?.liveBall?.Commentary,
        //                             });
        //                         } else {
        //                             setCurrShot({ commentry: data?.liveBall?.Commentary });
        //                         }
        //                     }

        //                 }

        //             }
        //         }
        //     } catch {

        //     }
        // }
    }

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

                    <View className='gap-4'>

                        <View className='items-center py-5'
                            style={{
                                borderWidth: 1,
                                borderColor: '#E0E0E0',
                                borderRadius: 5,
                                gap: 10
                            }}
                        >

                            <View className='flex-row gap-2'>
                                <Image
                                    source={require('../../../assets/icons/commentary.png')}
                                    style={{ width: 25, height: 25 }}
                                />
                                <Text className='text-2xl' style={{ fontWeight: '700' }}>Commentary</Text>
                            </View>

                            <View className=' gap-3'>

                                <Menu
                                    visible={visible}
                                    onDismiss={closeMenu}
                                    anchor={
                                        <Button
                                            mode="contained"
                                            icon={'chevron-down'}
                                            onPress={openMenu}
                                            contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                                        >
                                            {filters?.team || options?.team}
                                        </Button>
                                    }
                                    contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                                >


                                    {
                                        options?.team && options?.team.map((element, index) => {
                                            return (
                                                <Menu.Item onPress={() => {
                                                    const index = inningData.indexOf(element);
                                                    const selectedInningId = inningIdData[index];
                                                    dispatch(
                                                        setFilters({
                                                            // ...old,
                                                            team: element,
                                                            inningId: selectedInningId,
                                                        }))
                                                    webSocketFunc(selectedInningId, filters.commentary_type);
                                                    closeMenu();
                                                }}
                                                    title={element}
                                                />
                                            )
                                        })
                                    }
                                </Menu>

                                <Menu
                                    visible={commentaryTypeVisible}
                                    onDismiss={commentaryTypeCloseMenu}
                                    anchor={
                                        <Button
                                            mode="contained"
                                            icon={'chevron-down'}
                                            onPress={commentaryTypeOpenMenu}
                                            contentStyle={{ flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' }}
                                        >
                                            {filters?.commentry_type}
                                        </Button>
                                    }
                                    contentStyle={{ backgroundColor: 'white', borderRadius: 10 }}
                                >


                                    {
                                        options?.type && options?.type.map((element, index) => {
                                            return (
                                                <Menu.Item onPress={() => {
                                                    dispatch(
                                                        setFilters({
                                                            // ...old,
                                                            commentry_type: element
                                                        }))
                                                    webSocketFunc(filters.inningId, element);
                                                    commentaryTypeCloseMenu();
                                                }}
                                                    title={element}
                                                />
                                            )
                                        })
                                    }
                                </Menu>

                            </View>

                        </View>

                        <View className='gap-4 flex-col-reverse'>
                            <OtherCommentary commentary={data?.toss} />
                            {
                                data &&
                                data?.commentary?.map((over, i) => {
                                    return <DisplayOverCommentary key={i} over={over} />;
                                })
                            }
                        </View>

                    </View>

                )
            }
        </View>
    );
}








// import * as React from 'react';
// import { Button, Divider, Menu, PaperProvider } from 'react-native-paper';

// const MyComponent = () => {
//     const [visible, setVisible] = React.useState(false);

//     const openMenu = () => setVisible(true);

//     const closeMenu = () => setVisible(false);

//     return (
//         <PaperProvider>
//             <View
//                 style={{
//                     paddingTop: 50,
//                     flexDirection: 'row',
//                     justifyContent: 'center',
//                 }}>
//                 <Menu
//                     visible={visible}
//                     onDismiss={closeMenu}
//                     anchor={<Button onPress={openMenu}>Show menu</Button>}>
//                     <Menu.Item onPress={() => { }} title="Item 1" />
//                     <Menu.Item onPress={() => { }} title="Item 2" />
//                     <Divider />
//                     <Menu.Item onPress={() => { }} title="Item 3" />
//                 </Menu>
//             </View>
//         </PaperProvider>
//     );
// };

// export { MyComponent };

