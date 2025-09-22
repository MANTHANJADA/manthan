import { useEffect, useState } from "react";
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ImageViewing from 'react-native-image-viewing';

import { RootState } from '@/reduxtoolkit/store';
import { useSelector } from 'react-redux';

export default function Gallary() {

    const [data, setData] = useState(null);
    const [visible, setIsVisible] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openImage = (index) => {
        setCurrentIndex(index);
        setIsVisible(true);
    };


    const wsData = useSelector((state: RootState) => state.liveScore.rawMessage);

    useEffect(() => {
        if (wsData?.gallaryData) {
            if (Array.isArray(wsData?.gallaryData)) return;
            setData(wsData?.gallaryData);

        }
    }, [wsData])


    const formattedImages = data?.gallary.map(uri => ({ uri }));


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

                    data?.gallary == 0 ? (

                        <View
                            className="p-3 gap-3"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                                borderRadius: 5,
                                height: 250,
                                alignItems: 'center',
                                justifyContent: 'center',
                                paddingHorizontal: 15,
                                gap: 5
                            }}
                        >

                            <Image
                                // source={require('../../assets/images/goldenBall.jpg')}
                                className="rounded-lg"
                                source={require('../../../assets/images/cameraMan.png')}
                                style={{ width: 100, height: 100 }}
                            />

                            <View className="gap-2">
                                <Text className="text-center font-semibold color-[#808080]">Oops...It's empty in here.</Text>
                                <Text className="text-center font-semibold color-[#808080]">Match photos has not been uploaded yet by scorer.</Text>
                            </View>

                        </View>

                    ) : (

                        <View
                            className="p-3 rounded-lg"
                            style={{
                                borderWidth: 1,
                                borderColor: '#E1E1E1',
                            }}
                        >
                            <FlatList
                                data={formattedImages}
                                numColumns={2}
                                keyExtractor={(_, i) => i.toString()}
                                renderItem={({ item, index }) => (
                                    <TouchableOpacity 
                                        onPress={() => openImage(index)}
                                        style={styles.imageWrapper}
                                    >
                                        <Image
                                            source={{ uri: item.uri }}
                                            // style={{ width: '50%', height: 100, margin: 5, borderRadius: 10 }}
                                            style={styles.image}
                                            resizeMode="cover"
                                        />
                                    </TouchableOpacity>
                                )}
                            />

                            <ImageViewing
                                images={formattedImages}
                                imageIndex={currentIndex}
                                visible={visible}
                                onRequestClose={() => setIsVisible(false)}
                            />

                        </View>
                    )
                )
            }
        </View>
    )
}

const screenWidth = Dimensions.get('window').width;
const imageSize = (screenWidth - 70) / 2; // 15px total padding: 10 outer + 5 between

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  imageWrapper: {
    width: imageSize,
    margin: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    backgroundColor: '#ccc',
  }
});