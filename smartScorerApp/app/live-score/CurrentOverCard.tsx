import VisualiseShotArea from "@/components/VisualiseShotArea";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { IconButton } from 'react-native-paper';

import { setCurrBall } from '@/reduxtoolkit/features/liveScore/liveScoreSlice';
import { AppDispatch, RootState } from '@/reduxtoolkit/store';
import { useDispatch, useSelector } from 'react-redux';
import { getSocket } from './socketInstance';




// export default function CurrentOverCard({ 
//     id,
//     lastBall,
//     cShot,
//     socket,
//     currBall,
//     setCurrBall = () => {} 
// }: any) {

// export default function CurrentOverCard({
//     id,
//     lastBall,
//     cShot,
//     socket,
//     wsData,
//     currBall,
//     setCurrBall = () => {} 
// }: any) {

export default function CurrentOverCard() {
    
    const [data, setData] = useState(null);

    const dispatch = useDispatch<AppDispatch>();

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);
    const currBall = useSelector((state : RootState) => state.liveScore.currBall);
    const socket = getSocket();
    const id = useSelector((state : RootState) => state.liveScore.id);

    // const [currBall, setCurrBall] = useState("0");

    useEffect(() => {

        if (wsData?.fullScore) {

            if (!Array.isArray(wsData?.fullScore)) {
                setData(wsData?.fullScore);
                setLastBall(wsData?.fullScore?.currentBall);
                // setCurrBall(wsData?.fullScore?.currentBall);
            }

        }

        if (wsData?.liveBall) {

            if (!Array.isArray(wsData?.liveBall)) {
                if (wsData?.liveBall?.ballLocation?.x) {
                    setCurrShot({
                        location: { ...wsData?.liveBall?.ballLocation },
                        ...wsData?.liveBall?.ball,
                        commentry: wsData?.liveBall?.Commentary,
                    });
                } else {
                    setCurrShot({ commentry: wsData?.liveBall?.Commentary });
                }
            }

        }

    }, [wsData])

    // useEffect(() => {
    //     setCurrBall(data?.currentBall);
    // }, [data])

    const [loading, setLoading] = useState(false);
    // const [currBall, setCurrBall] = useState("0");
    // const [currShot, setCurrShot] = useState(null);
    // const [currShot, setCurrShot] = useState(cShot);
    const [lastBall, setLastBall] = useState("0");
    const [currShot, setCurrShot] = useState('');

    // useEffect(() => {
    //     setCurrBall(lastBall);
    // }, [lastBall]);

    // useEffect(() => {
    //     setCurrShot(cShot);
    // }, [cShot])

    // useEffect(() => {
    //     console.log(wsData);
    // }, [wsData])

    // useEffect(() => {

    //     setCurrShot(cShot);

    //     let data = cShot;

    //     if (data?.status_code == 200) {
    //         if (data?.liveBall?.ballLocation?.x) {
    //             setCurrShot({
    //                 location: { ...data?.liveBall?.ballLocation },
    //                 ...data?.liveBall?.ball,
    //                 commentry: data?.liveBall?.Commentary,
    //             });
    //         } else {
    //             setCurrShot({ commentry: data?.liveBall?.Commentary });
    //         }
    //     }
    // }, [cShot])


    // useEffect(() => {
    //     setCurrBall(lastBall);
    // }, [lastBall]);


    function changeABowl(over, add) {

        if (!over.includes(".")) {
            over += ".0";
        }

        if (loading) return over;

        if (over == lastBall && add == 1) return over;
        const [whole, fraction] = over.split(".").map(Number);
        let balls = whole * 6 + fraction + add;

        if (balls <= 0) {
            return "0.1";
        }
        const whole1 = Math.floor(balls / 6);
        const fraction1 = balls % 6;
        if (balls % 6 == 0) {
            return `${whole1 - 1}.6`;
        }
        // return `${whole1}.${fraction1}`;
        const newOver = `${whole1}.${fraction1}`;

        if (newOver <= lastBall) {
            return `${whole1}.${fraction1}`;
        }

        if (newOver > lastBall) {
            return lastBall;
        }

    }

    function sendDataAndGetData(currBall) {


        // setLoading(true);
        
        if(!socket) return;

        try {

            const socketData = JSON.stringify({
                api_type: 'liveBall',
                matchId: id,
                ballNo: currBall,
            });

            socket.send(socketData);

            // setLoading(false);

        } catch (error) {

            // setLoading(false);
            // console.error(error);
            // enqueueSnackbar("Something went wrong, refresh the page.", {
            //     variant: "error",
            // });

        }

    }

    return (
        <View
            style={{
                borderWidth: 1,
                borderColor: '#E0E0E0',
                borderRadius: 5,
                padding: 12,
                width: '100%',
                gap: 20
            }}
        >

            <View className="w-12 items-center justify-center bg-primary rounded-md">
                <Text className="text-lg font-semibold color-white">
                    LIVE
                </Text>
            </View>

            <View className="items-center justify-center">
                <VisualiseShotArea shots={[{ ...currShot }]} />
            </View>

            <View className="flex-row items-center justify-center gap-3">
                <IconButton
                    icon="chevron-left"
                    iconColor={'#0088EA'}
                    size={30}
                    style={{ margin: 0 }}
                    onPress={() => {
                        dispatch(setCurrBall(changeABowl(currBall, -1)));
                        sendDataAndGetData(changeABowl(currBall, -1));
                    }}
                />

                <Text className='text-lg font-semibold min-w-[48] text-center'>
                    {currBall}
                </Text>

                <IconButton
                    icon="chevron-right"
                    iconColor={'#0088EA'}
                    size={30}
                    style={{ margin: 0, }}
                    onPress={() => {
                        dispatch(setCurrBall(changeABowl(currBall, 1)));
                        sendDataAndGetData(changeABowl(currBall, 1));
                    }}
                />

            </View>

            <View>
                <Text className="text-center">
                    {currShot?.commentry ? currShot?.commentry : "No Commentry"}
                </Text>
            </View>

        </View>
    )
}








// import { Text, View } from "react-native"
// import { Button } from "react-native-paper"

// export default function CurrentOverCard({
//     sendDataAndGetData
// }) {

    
// //     function sendDataAndGetData(currBall) {

// //         console.log(currBall);

// //         // setLoading(true);

// //         try {

// //             const socketData = JSON.stringify({
// //                 api_type: 'liveBall',
// //                 matchId: id,
// //                 ballNo: currBall,
// //             });

// //             socket.send(socketData);

//     return (
//         <View>
//             <Text>
//                 Something
//             </Text>
//             <Button onPress={() => sendDataAndGetData('1.6') }>
//                 nothing
//             </Button>
//         </View>
//     )
// }