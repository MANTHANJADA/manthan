import { ScrollView, Text, View } from "react-native";
import BallIndicator from "./BallIndicator";

export default function CommentaryRow({ commentary, ballNo, ball, noBall, wdBall }: any) {
    return (

        <View
            className='rounded-md py-3 px-4 gap-6 flex-row items-center'
            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
        >
            <Text>{ballNo}</Text>

            <BallIndicator
                ball={ball}
                live={''}
            />

            <Text className='flex-1'>
                {commentary}
            </Text>

        </View>

    )
}

export function OtherCommentary({ commentary, color = "primary.main", append = "" }) {
    return (

        <View className='rounded-md py-3 px-4 justify-center items-center bg-[#B3DFFF]'>
            <Text className="text-center color-primary">{append}{commentary}</Text>
        </View>
    )
}

function OverCompleteBox({ data }) {
    return (
        <View className="gap-2">

            <View className="px-2 py-4 gap-1 bg-primary rounded-lg">

                <View className="flex-row gap-3 items-center">
                    <Text className="color-white text-lg font-bold">End of over {data?.over}</Text>
                    <Text className="color-white text-lg font-normal">
                        {data?.overRuns} runs & {data?.wicket} wicket
                        {data?.wicket * 1 > 1 ? "s" : ""}
                    </Text>
                </View>

                <View className="flex-row items-center">
                    <Text className="color-white text-lg font-bold">{`${data?.batTeam}: ${data?.teamScore}`}</Text>
                </View>

            </View>

            <View className="bg-[#B3DFFF] rounded-lg">

                <View className="gap-2 p-3" style={{ borderBottomWidth: 1 }}>

                    <View className="flex-row justify-between">
                        <Text>{data?.striker?.name}</Text>
                        <Text>{data?.striker?.score}</Text>
                    </View>

                    <View className="flex-row justify-between">
                        <Text>{data?.nonStriker?.name}</Text>
                        <Text>{data?.nonStriker?.score}</Text>
                    </View>

                </View>

                <View className="gap-2 p-3">
                    <View className="flex-row justify-between">
                        <Text>{data?.bowler?.name}</Text>
                        <Text>{data?.bowler?.score}</Text>
                    </View>


                    <ScrollView horizontal showsHorizontalScrollIndicator={false}  >
                        <View className='flex-row gap-2 items-center'>

                            {data?.lastBalls &&
                                data?.lastBalls?.map((item, i) => {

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

            </View>

        </View>
    )
}


export function DisplayOverCommentary({ over }) {

    return (

        <View
            className='rounded-md gap-2 p-3 flex-col-reverse'
            style={{ borderWidth: 1, borderColor: '#E0E0E0' }}
        >
            {over?.map((item, index) => {
                return (
                    <View className="gap-2" key={index}>

                        {item?.otherCommentary &&
                            item?.otherCommentary?.map((item, i) => {

                                return (
                                    <OtherCommentary
                                        key={i}
                                        commentary={item}
                                        append="Scorer Note: "
                                    />
                                );
                            })}

                        {item?.lastOverSummary?.overComplete && (
                            <OverCompleteBox data={item?.lastOverSummary?.score} />
                        )}
                        <CommentaryRow
                            ballNo={item?.ballNo}
                            commentary={item?.Commentry}
                            ball={{
                                totalRuns: item?.ball?.runs,
                                deliveryType: item?.ball?.deliveryType,
                            }}
                        />

                    </View>
                )
            })}
        </View>
    )
}