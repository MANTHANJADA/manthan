import SelectCity from "@/components/selectors/SelectCity";
import { RootState } from "@/reduxtoolkit/store";
import { Ionicons } from "@expo/vector-icons";
import Slider from '@react-native-community/slider';
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Button, Card } from 'react-native-paper';
import { useSelector } from "react-redux";


export default function FilterDrawer({ filters, setFilters }) {

    const city = useSelector((state: RootState) => state.selectCity);

    useEffect(() => {
        console.log(city?.name);
    }, [city])

    const filterArr = [

        {
            heading: 'Status',
            headingValue: 'status',
            filter: [
                {
                    title: 'All',
                    value: 'all'
                },

                {
                    title: 'Live',
                    value: 'live'
                },

                {
                    title: 'Past',
                    value: 'past'
                },

                {
                    title: 'Upcoming',
                    value: 'upcoming'
                },

            ]
        },

        {
            heading: 'Location',
            headingValue: 'location',
            filter: [
                {
                    title: 'All',
                    value: 'all'
                },

                {
                    title: 'Select',
                    value: 'select'
                },

            ]
        },

        {
            heading: 'Ball type',
            headingValue: 'matchType',
            filter: [
                {
                    title: 'All',
                    value: 'all'
                },

                {
                    title: 'Leather',
                    value: 'leather'
                },

                {
                    title: 'Tennis',
                    value: 'tennis'
                },

                {
                    title: 'Other',
                    value: 'other'
                },

            ]
        },

        {
            heading: 'Match type',
            headingValue: 'ballType',
            filter: [
                {
                    title: 'All',
                    value: 'all'
                },

                {
                    title: 'Limited overs',
                    value: 'limitedOvers'
                },

                {
                    title: 'Test match',
                    value: 'testMatch'
                },

                {
                    title: 'Box cricket',
                    value: 'boxCricket'
                },

            ]
        },

    ]

    const minYear = 2016;
    const maxYear = new Date().getFullYear();

    const [locationOn, setlocationOn] = useState(false);

    const [allFilters, setAllFilters] = useState({
        status: "all",
        location: "all",
        matchType: "all",
        ballType: "all",
        year: minYear,
        yearChanged: false,
    });

    // const [filters, setFilters] = useState({});


    const applyFilter = (data) => setFilters(data);

    const handleReset = () => {
        setAllFilters({
            status: "all",
            location: "all",
            matchType: "all",
            ballType: "all",
            year: minYear,
            yearChanged: false,
        });
        applyFilter({});
        // setDrawerOpen(false);
    };


    const handleApply = () => {
        applyFilter({
            ...(allFilters.status != "all"
                ? { status: allFilters.status }
                : {}),
            ...(allFilters.location != "all"
                ? { location: city?.name }
                : {}),
            ...(allFilters.matchType
                ? { matchType: allFilters.matchType }
                : {}),
            ...(allFilters.ballType != "all"
                ? { ballType: allFilters.ballType }
                : {}),
            ...(allFilters.yearChanged
                ? { year: allFilters.year }
                : {}),
        });
        // setDrawerOpen(false);
    };

    return (
        <ScrollView className="flex-1 p-4">
            <View className="flex-1 gap-4 pb-8">

                <Card style={{ backgroundColor: '#ffffff', borderRadius: 5 }}>
                    <View className="flex-row gap-3 p-3">
                        <Button
                            mode="contained"
                            style={{
                                flex: 1,
                                borderRadius: 5,
                                backgroundColor: '#B3DFFF',
                            }}
                            textColor="#0088ED"
                            onPress={handleApply}
                        >
                            APPLY
                        </Button>
                        <Button
                            mode="outlined"
                            style={{
                                flex: 1,
                                borderRadius: 5,
                                borderColor: '#0088ED'
                            }}
                            textColor="#0088ED"
                            onPress={handleReset}
                        >
                            RESET
                        </Button>
                    </View>
                </Card>


                {/* Status Card */}
                {/* <Card style={{ backgroundColor: '#ffffff', borderRadius: 5 }}>


                    <View className="gap-3 p-3">
                        <Text className="text-xl font-semibold">Status</Text>
                        <View className="gap-3 pl-4">
                            <Text className="font-semibold">All</Text>
                            <Text className="font-semibold">Live</Text>
                            <Text className="font-semibold">Past</Text>
                            <Text className="font-semibold">Upcoming</Text>
                        </View>
                    </View>
                </Card> */}


                {

                    filterArr.map((element, index) => {

                        const { heading, filter, headingValue } = element;

                        return (

                            index != 1 ? (

                                <Card style={{ backgroundColor: '#ffffff', borderRadius: 5 }} key={index}>
                                    <View className="gap-3 p-3">
                                        <Text className="text-xl font-semibold">{heading}</Text>
                                        <View className="gap-3 pl-4">

                                            {
                                                filter.map((element, index) => {

                                                    const { title, value } = element;

                                                    return (
                                                        <Text
                                                            key={index}
                                                            className="font-semibold"
                                                            style={{
                                                                color: allFilters[headingValue] == value && '#0088ED'
                                                            }}
                                                            onPress={() => setAllFilters(old => ({
                                                                ...old,
                                                                [headingValue]: value
                                                            }))}
                                                        >
                                                            {title}
                                                        </Text>
                                                    )
                                                })
                                            }
                                        </View>


                                    </View>
                                </Card>

                            ) : (
                                <Card style={{ backgroundColor: '#ffffff', borderRadius: 5 }}>


                                    <View className="gap-3 p-3">
                                        <Text className="text-xl font-semibold">{heading}</Text>
                                        <View className="gap-3 pl-4">
                                            {/* <Text className="font-semibold">All</Text> */}
                                            <Text
                                                className="font-semibold"
                                                style={{
                                                    color: allFilters[headingValue] == 'all' && '#0088ED'
                                                }}
                                                onPress={() => {
                                                    setlocationOn(false);
                                                    setAllFilters(old => ({
                                                        ...old,
                                                        [headingValue]: 'all'
                                                    }))
                                                }}
                                            >
                                                All
                                            </Text>

                                            <Text
                                                className="font-semibold"
                                                onPress={() => {
                                                    setlocationOn((old) => !old);
                                                    setAllFilters(old => ({
                                                        ...old,
                                                        [headingValue]: city?.name
                                                    }))
                                                }}
                                            >
                                                Select
                                            </Text>

                                            {locationOn && <SelectCity />}
                                        </View>
                                    </View>
                                </Card>
                            )

                        )
                    })
                }

                {/* Slider Card */}
                <Card style={{ backgroundColor: '#ffffff', borderRadius: 5 }}>
                    <View className="gap-3 p-3">
                        <Text className="text-xl font-semibold">Year</Text>

                        <View className="flex-row items-center gap-4">
                            {/* Decrease Year */}
                            <TouchableOpacity
                                onPress={() => {
                                    setAllFilters(old => ({
                                        ...old,
                                        yearChanged: true,
                                        year: old.year <= minYear ? minYear : old.year - 1,
                                    }));
                                }}
                                style={{
                                    backgroundColor: '#e6f0ff',
                                    padding: 10,
                                    borderRadius: 50,
                                }}
                            >
                                <Ionicons name="remove" size={20} color="#0088ED" />
                            </TouchableOpacity>

                            {/* Slider */}
                            <Slider
                                style={{ flex: 1 }}
                                minimumValue={minYear}
                                maximumValue={maxYear}
                                step={1}
                                value={allFilters.year}
                                onValueChange={(value) =>
                                    setAllFilters((old) => ({
                                        ...old,
                                        yearChanged: true,
                                        year: value,
                                    }))
                                }
                                minimumTrackTintColor="#0088ED"
                                maximumTrackTintColor="#ccc"
                                thumbTintColor="#0088ED"
                            />

                            {/* Increase Year */}
                            <TouchableOpacity
                                onPress={() => {
                                    setAllFilters(old => ({
                                        ...old,
                                        yearChanged: true,
                                        year: old.year >= maxYear ? maxYear : old.year + 1,
                                    }));
                                }}
                                style={{
                                    backgroundColor: '#e6f0ff',
                                    padding: 10,
                                    borderRadius: 50,
                                }}
                            >
                                <Ionicons name="add" size={20} color="#0088ED" />
                            </TouchableOpacity>
                        </View>

                        <Text className="text-center text-base text-[#0088ED] font-medium">
                            Selected Year: {allFilters.year}
                        </Text>
                    </View>
                </Card>


            </View>
        </ScrollView>
    );
}
