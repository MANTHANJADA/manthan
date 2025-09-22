import { Image, Text, View } from "react-native";
import { Avatar } from 'react-native-paper';

export default function MVPCard({
    mvp,
    handleClick = false,
    isGolden = false,
    href = "#",
}) {

    console.log(mvp?.profile);


    const ballImage = isGolden
        ? require('../../assets/images/goldenBall.jpg')
        : require('../../assets/images/normalBallBg.jpg');


    return (
        <View
            className="p-3 bg-[#E5ECED]"
            style={{
                borderWidth: 1,
                borderColor: '#E1E1E1',
                borderRadius: 10,
                height: 300
            }}
        >

            <View className="relative">

                <Image
                    // source={require('../../assets/images/goldenBall.jpg')}
                    className="rounded-lg"
                    source={ballImage}
                    style={{ width: '100%', height: 130 }}
                />

                <View className="absolute w-full pt-2 px-3 flex-row items-center justify-between">

                    <View className="items-center justify-center">
                        <Text className="text-white text-xl font-bold">{mvp?.title[0]?.value}</Text>
                        <Text className="text-white">{mvp?.title[0]?.name}</Text>
                    </View>

                    <View className="items-center justify-center">
                        <Text className="text-white text-xl font-bold">{mvp?.title[1]?.value}</Text>
                        <Text className="text-white">{mvp?.title[1]?.name}</Text>
                    </View>

                </View>

                <View
                    className="items-center justify-center absolute"
                    style={{
                        top: '68%',
                        left: '50%',
                        transform: [{ translateX: -40 }],
                    }}
                >
                    <View
                        style={{
                            borderRadius: '50%',
                            borderWidth: 3,
                            borderColor: '#ffffff'
                        }}
                    >

                        {
                            mvp?.profile ? (
                                <Avatar.Image size={70} source={{ uri: mvp?.profile }} />
                            ) : (
                                <Avatar.Text size={70} label={mvp?.name?.charAt(0).toUpperCase()} color="4D565C" style={{ backgroundColor: '#B3DFFF' }} />
                            )
                        }


                    </View>

                </View>

            </View>


            {/* <View className="flex-1 flex-row items-end justify-center bg-red-500"> */}
            <View className="flex-1 flex-row items-end justify-center">
                <View className="gap-5">

                    <View className="items-center justify-center">
                        <Text className="color-[#333333] capitalize text-2xl font-bold">
                            {mvp?.name}
                        </Text>
                        <Text className="color-[#808080] capitalize text-center font-semibold" numberOfLines={1}>
                            {mvp?.teamName?.name}
                        </Text>
                    </View>

                    <View className="flex-row gap-6">

                        {
                            mvp?.stats &&
                            Object.keys(mvp?.stats).map((key) => {
                                return (
                                    <View key={key} className="items-center">
                                        <Text className="color-[#333333] text-xl font-semibold">
                                            {mvp?.stats[key]}
                                        </Text>
                                        <Text className="text-xs">
                                            {key}
                                        </Text>
                                    </View>
                                );
                            })
                        }

                    </View>

                </View>

            </View>

        </View>
    )
}