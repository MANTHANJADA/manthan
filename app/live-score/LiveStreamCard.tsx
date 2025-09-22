import { useEffect, useState } from 'react';
import { Dimensions, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { WebView } from 'react-native-webview';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';
// export default function LiveStreamCard({ liveViewer, totalViews, liveStream, liveStreaming }: any) {
export default function LiveStreamCard() {
    // console.log(liveStreaming);

    const [liveViewer, setLiveViewer] = useState(0);
    const [totalViews, setTotalViews] = useState(0);
    const [liveStream, setLiveStream] = useState();


    const [data, setData] = useState(null);

    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {

        if (wsData?.status_code === 200) {
            wsData?.liveViewer && setLiveViewer(wsData?.liveViewer);
            wsData?.totalViews && setTotalViews(wsData?.totalViews);
        }

        if (wsData?.fullScore) {

            if (!Array.isArray(wsData?.fullScore)) {
                // setData(wsData?.fullScore);
                setLiveStream(wsData?.fullScore?.liveStreaming);
            };
        }

    }, [wsData])

    return (
        <View className='gap-4'>

            {
                liveStream && liveStream != "" && (

                    <View className="w-full">
                        <WebView
                            // source={{ uri: liveStream }}
                            source={{ uri: liveStream }}
                            // style={styles.webview}
                            // style={{ width: Dimensions.get('window').width, height : 200, borderRadius : 5 }}
                            style={{ width: Dimensions.get('window').width, height: 200, borderRadius: 5 }}
                            javaScriptEnabled={true}
                            allowsFullscreenVideo={true}
                            mediaPlaybackRequiresUserAction={false}
                        />
                    </View>

                )
            }

            <View
                style={{
                    borderWidth: 1,
                    borderColor: '#E0E0E0',
                    paddingHorizontal: 15
                }}
                className='rounded-md'
            >
                <View className='flex-row justify-between items-center py-2' style={{ borderBottomWidth: 1, borderColor: '#E0E0E0' }}>
                    <Text className='text-lg font-semibold'>
                        Total views
                    </Text>
                    <Text className='text-lg font-semibold'>
                        {totalViews}
                    </Text>
                </View>

                <View className='flex-row justify-between items-center py-2'>
                    <Text className='text-lg font-semibold'>
                        Live Viewers
                    </Text>
                    <Text className='text-lg font-semibold'>
                        {liveViewer}
                    </Text>
                </View>
            </View>

            <Button mode="contained" style={{ borderRadius: 5 }} onPress={() => console.log('Pressed')}>
                View All Live Streams
            </Button>

        </View>
    )
}

// import React from 'react';
// import { Dimensions, StyleSheet, View } from 'react-native';
// import { WebView } from 'react-native-webview';

// const LiveStreamEmbed = ({ liveStream }) => {
//   return (
//     // <View style={styles.container}>
//     <View className='w-full p-4'>
//       <WebView
//         // source={{ uri: liveStream }}
//         source={{ uri: 'https://www.youtube.com/embed/chx9Rs41W6g?si=k36OymoVfE6LvmTo' }}
//         // style={styles.webview}
//         // style={{ width: Dimensions.get('window').width, height : 200, borderRadius : 5 }}
//         style={{ width: Dimensions.get('window').width, height : 200, borderRadius : 5 }}
//         javaScriptEnabled={true}
//         allowsFullscreenVideo={true}
//         mediaPlaybackRequiresUserAction={false}
//       />
//     </View>
//   );
// };


// export default LiveStreamEmbed;
