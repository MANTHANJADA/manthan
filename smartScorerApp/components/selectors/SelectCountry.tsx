// import { api } from "@/api";
// import { NEXT_PUBLIC_X_CSCAPI_KEY } from '@env';
// import { useEffect, useState } from "react";
// import { View } from "react-native";
// import { Text } from "react-native-paper";

// // export default function SelectCountry({ setSelectedCountry, selectedCountry,defaultValue }) {

// type SelectCountryProps = {
//     setSelectedCountry: React.Dispatch<React.SetStateAction<string | null>>
//     selectedCountry: string,
//     defaultValue: string
// }

// export default function SelectCountry({ setSelectedCountry, selectedCountry, defaultValue }: SelectCountryProps) {
//     const [options, setOptions] = useState<any[]>([]);
//     const [loading, setLoading] = useState(false);
//     //   const { setCode } = useContext(GlobalContext);

//     useEffect(() => {

//         (async () => {
//             try {
//                 setLoading(true);
//                 const res = await api.get(
//                     "https://api.countrystatecity.in/v1/countries",
//                     {
//                         withCredentials: false,
//                         headers: {
//                             "X-CSCAPI-KEY": NEXT_PUBLIC_X_CSCAPI_KEY,
//                         },
//                     }
//                 );
//                 // console.log(res.data);
//                 setOptions(res.data);

//                 const defaultCountry = res.data.find((a: any) => a.name == defaultValue) || res.data.find((a: any) => a.name == "India");
//                 setSelectedCountry(defaultCountry);
//                 // setCode(defaultCountry.iso2);
//             } catch (error) {
//                 setOptions([]);
//             }
//             setLoading(false);
//         })();

//     }, []);

//     useEffect(() => {
//         console.log(selectedCountry);
//     }, [selectedCountry])

//     const [visible, setVisible] = useState(false);

//     const openMenu = () => setVisible(true);

//     const closeMenu = () => setVisible(false);

//     return (
//         <View>
//             <Text>SelectCountry</Text>
//         </View>
//     )
// }










// import { api } from "@/api";
import api from "@/api";
import { NEXT_PUBLIC_X_CSCAPI_KEY } from "@env";
import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    TouchableOpacity,
    View
} from "react-native";
// import { Avatar, List, Modal, Portal, Text, TextInput } from "react-native-paper";
import { HelperText, Modal, Portal, Text, TextInput } from "react-native-paper";
// import { Modal } from "react-native";




import { setSelectedCountry } from "@/reduxtoolkit/features/selectCountry/countrySlice";
import { AppDispatch, RootState } from "@/reduxtoolkit/store";
import { useDispatch, useSelector } from "react-redux";


type Country = {
    name: string;
    iso2: string;
};

type SelectCountryProps = {
    // setSelectedCountry: React.Dispatch<React.SetStateAction<string | null>>;
    setSelectedCountry: React.Dispatch<React.SetStateAction<any>>;
    // selectedCountry: string;
    selectedCountry: any;
    defaultValue: string;
};

// export default function SelectCountry({
//     setSelectedCountry,
//     selectedCountry,
//     defaultValue,
// }: SelectCountryProps) {

interface Props {
    errorMsg?: string
}

export default function SelectCountry({ errorMsg } : Props) {

    const dispatch = useDispatch<AppDispatch>();

    const selectedCountry = useSelector((state: RootState) => state.selectCountry)
    // console.log(selectedCountry);


    const [options, setOptions] = useState<Country[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [visible, setVisible] = useState(false);

    useEffect(() => {

        (async () => {
            try {
                setLoading(true);
                const res = await api.get("https://api.countrystatecity.in/v1/countries", {
                    headers: {
                        "X-CSCAPI-KEY": NEXT_PUBLIC_X_CSCAPI_KEY,
                    },
                });

                setOptions(res.data);

                const defaultCountry =
                    // res.data.find((c: Country) => c.name === defaultValue) ||
                    res.data.find((c: Country) => c.name === "India");

                if (defaultCountry) {

                    // setSelectedCountry(defaultCountry.name);
                    // setSearch(defaultCountry.name);

                    // setSelectedCountry(defaultCountry);
                    dispatch(setSelectedCountry(defaultCountry));
                    setSearch(defaultCountry.name);
                }

                // dispatch(setSelectedCountry(defaultCountry));
                // setSearch(defaultCountry.name);

            } catch (err) {
                console.error("Failed to fetch countries:", err);
                setOptions([]);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const filteredOptions = options.filter((country) =>
        country.name.toLowerCase().includes(search.toLowerCase())
    );

    // const openModal = (value : string) => {
    //     if (visible) return;
    //     setVisible(true);
    //     setSearch(value);
    // };

    const openModal = () => {
        if (visible) return;
        setVisible(true);
        // setSearch(selectedCountry || defaultValue);
        setSearch(selectedCountry?.name);
    };

    const closeModal = () => {
        setVisible(false);
        setSearch("");
    };

    return (


        <View>

            <TextInput
                placeholder="Select Country"
                value={selectedCountry?.name}
                mode="flat"
                keyboardType="phone-pad"
                left={
                    selectedCountry?.iso2 && (
                        <TextInput.Icon
                            icon={() => (
                                <Image
                                    source={{
                                        uri: `https://flagcdn.com/w40/${selectedCountry?.iso2.toLowerCase()}.png`,
                                    }}
                                    style={{
                                        width: 30,
                                        height: 20,
                                        borderRadius: 4,
                                        marginRight: 8,
                                    }}
                                />
                            )}
                        />
                    )
                }

                style={{ backgroundColor: '#ffffff' }}
                onPress={openModal}
            />

            {
                errorMsg &&
                (
                    <HelperText type="error" visible={errorMsg !== ''}>
                        {errorMsg}
                    </HelperText>
                )
            }

            <Portal>

                <Modal
                    visible={visible}
                    onDismiss={closeModal}
                    contentContainerStyle={{
                        backgroundColor: "#ffffff",
                        margin: 20,
                        borderRadius: 12,
                        maxHeight: '50%'
                    }}
                >

                    {/* <View className="p-4 h-full" style={{ height: '100%' }}> */}
                    <View style={{ padding: 16 }}>

                        <TextInput
                            placeholder="Search country..."
                            value={search}
                            mode="flat"
                            style={{ backgroundColor: '#ffffff' }}
                            onChangeText={setSearch}
                            autoFocus
                        />

                        <FlatList
                            data={filteredOptions}
                            keyExtractor={(item) => item.iso2}

                            renderItem={({ item }) => (

                                <TouchableOpacity
                                    onPress={() => {
                                        dispatch(setSelectedCountry(item));
                                        closeModal();
                                    }}
                                >

                                    <View className="flex-row items-center gap-4" style={{ paddingHorizontal: 10, paddingVertical: 8 }}>
                                        <Image
                                            source={{ uri: `https://flagcdn.com/w40/${item.iso2.toLowerCase()}.png` }}
                                            style={{ width: 40, height: 25 }}
                                        />
                                        <Text className="text-lg font-medium" style={{ fontSize: 18, fontWeight: 700 }}>{item.name}</Text>
                                    </View>

                                </TouchableOpacity>
                            )}

                            ListEmptyComponent={
                                <View className="flex-1 items-center justify-center h-full">
                                    <Text className="text-center mt-5">
                                        {loading ? "Loading..." : "No countries found"}
                                    </Text>
                                </View>
                            }
                        />

                    </View>
                </Modal>

            </Portal>

        </View>
        // </KeyboardAvoidingView>
    );
}