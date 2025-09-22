import { Text, View } from 'react-native';
import getBallColor from './utility/getBallColor';

export default function BallIndicator({ ball, isLastBall = false, noBall, wdBall, live, sizeStyle = '' } : any) {

    const { run, bgColor, breakLine, textColor, is_wd_run_wicket } = getBallColor(ball, noBall, wdBall, live);

    let runArr;
    if (breakLine) {
        runArr = run?.split(" ");
    }

    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems : 'center',
                justifyContent : 'center'
            }}
        >

            <View style={{
                backgroundColor: bgColor,
                width: 35,
                height: 35,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                ...sizeStyle
            }}>
                <Text
                    style={{
                        fontSize: run?.length > 1 ? 12 : 16,
                        fontWeight: 500,
                        textAlign: 'center',
                        color: textColor,
                    }}
                >
                    {/* {run} */}
                    {breakLine ? `${runArr[0]}\n${runArr[1]}` : run}
                </Text>

            </View>

            {isLastBall && (
                <View
                    style={{
                        height: 30,
                        borderWidth: 1,
                        padding : 0,
                        backgroundColor : '#000000',
                        borderColor: 'black',
                        marginHorizontal: 16,
                    }}
                />
            )}
        </View>

    )
}