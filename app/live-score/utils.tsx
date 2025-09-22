import { Link } from "expo-router";
import { Text, View } from "react-native";

export function TableRowBatter({ id, name, c1, c2, c3, c4, c5, headerRow, customStyle }: any) {

    const fontWeight = headerRow ? "700" : "normal";

    return (

        <View
            className='px-3 py-2 pr-1 flex-row items-center'
            style={{
                // borderTopLeftRadius: 4,
                // borderTopRightRadius: 4,
                ...customStyle,
                backgroundColor: headerRow ? "#f6f7f8" : "#fff",
            }}
        >
            <View className='w-[55%]'>
                {/* <Text className='font-bold uppercase'>{name}</Text> */}
                <Text
                    className='uppercase'
                    style={{ fontWeight: fontWeight }}
                >
                    {name}
                </Text>
            </View>
            <View className='flex-row w-[45%]'>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c1}</Text>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c2}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c3}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c4}</Text>
                <Text className='w-[30%] text-center' style={{ fontWeight: fontWeight }} >{c5}</Text>
            </View>
        </View>
    )
}



export function TableRowBatterExtended({
    id,
    name,
    outInfo,
    c1,
    c2,
    c3,
    c4,
    c5,
    headerRow,
    notOut = false,
    customStyle
}: any) {

    const fontWeight = headerRow ? "700" : "normal";

    return (

        // <View
        //     className='px-3 py-2 pr-1 flex-row items-center'
        //     style={{
        //         // borderTopLeftRadius: 4,
        //         // borderTopRightRadius: 4,
        //         ...customStyle,
        //         backgroundColor: headerRow ? "#f6f7f8" : "#fff",
        //     }}
        // >
        //     <View className='w-[55%]'>
        //         {/* <Text className='font-bold uppercase'>{name}</Text> */}
        //         <Text
        //             className='uppercase'
        //             style={{ fontWeight: fontWeight }}
        //         >
        //             {name}
        //         </Text>
        //     </View>
        //     <View className='flex-row w-[45%]'>
        //         <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c1}</Text>
        //         <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c2}</Text>
        //         <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c3}</Text>
        //         <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c4}</Text>
        //         <Text className='w-[30%] text-center' style={{ fontWeight: fontWeight }} >{c5}</Text>
        //     </View>
        // </View>



        <View
            className='flex-row items-center px-3 py-2 pr-1 relative'
            style={{
                borderBottomWidth: headerRow ? 0 : 1,
                borderColor: '#F1F1F1',
                backgroundColor: headerRow ? "#f6f7f8" : "#fff",
            }}
        >

            {
                notOut && (
                    <View className='absolute bg-primary h-[47]'
                        style={{
                            borderWidth: 1,
                            borderColor: '#0088EA'
                        }}
                    ></View>
                )
            }


            <View className='w-[55%]'>
                <Link href={headerRow ? "#" : `/player/${id}/cricket/matches`}>
                    <Text className='uppercase' style={{ fontWeight: fontWeight }} >{name}</Text>
                </Link>
                {outInfo && (
                    <Text className='color-[#BDA4A9] text-xs font-semibold uppercase'>{outInfo}</Text>
                )}
            </View>
            <View className='flex-row w-[45%]'>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c1}</Text>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c2}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c3}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c4}</Text>
                <Text className='w-[30%] text-center' style={{ fontWeight: fontWeight }} >{c5}</Text>
            </View>
        </View>

    )

}



export function TableRowBowler({ id, name, c1, c2, c3, c4, c5, headerRow }: any) {

    const fontWeight = headerRow ? "700" : "normal";

    return (

        <View
            className='px-3 py-2 pr-1 flex-row items-center'
            style={{
                borderBottomWidth: headerRow ? 0 : 1,
                borderColor: '#F1F1F1',
                backgroundColor: headerRow ? "#f6f7f8" : "#fff",
            }}
        >
            <View className='w-[55%]'>
                {/* <Text className='font-bold uppercase'>{name}</Text> */}
                <Text
                    className='uppercase'
                    style={{ fontWeight: fontWeight }}
                >
                    {name}
                </Text>
            </View>
            <View className='flex-row w-[45%]'>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c1}</Text>
                <Text className='w-[19%] text-center' style={{ fontWeight: fontWeight }} >{c2}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c3}</Text>
                <Text className='w-[16%] text-center' style={{ fontWeight: fontWeight }} >{c4}</Text>
                <Text className='w-[30%] text-center' style={{ fontWeight: fontWeight }} >{c5}</Text>
            </View>
        </View>
    )
}