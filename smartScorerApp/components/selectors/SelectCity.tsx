// import api from "@/api";
// import { NEXT_PUBLIC_X_CSCAPI_KEY } from "@env";
// import { useEffect, useState } from "react";
// import {
//     FlatList,
//     Image,
//     TouchableOpacity,
//     View
// } from "react-native";
// // import { Avatar, List, Modal, Portal, Text, TextInput } from "react-native-paper";
// import { Modal, Portal, Text, TextInput } from "react-native-paper";
// // import { Modal } from "react-native";




// // import { setSelectedCity } from "@/reduxtoolkit/features/selectCountry/countrySlice";
// import { setSelectedCity } from "@/reduxtoolkit/features/selectCity/citySlice";
// import { AppDispatch, RootState } from "@/reduxtoolkit/store";
// import { useDispatch, useSelector } from "react-redux";


// type Country = {
//     name: string;
//     iso2: string;
// };

// type City = {
//     id: string | number;
//     name: string;
// };

// type SelectCountryProps = {
//     // setSelectedCity: React.Dispatch<React.SetStateAction<string | null>>;
//     setSelectedCity: React.Dispatch<React.SetStateAction<any>>;
//     // selectedCountry: string;
//     selectedCountry: any;
//     defaultValue: string;
// };

// // export default function SelectCountry({
// //     setSelectedCity,
// //     selectedCountry,
// //     defaultValue,
// // }: SelectCountryProps) {


// export default function SelectCity() {

//     const dispatch = useDispatch<AppDispatch>();

//     const selectedCountry = useSelector((state: RootState) => state.selectCountry);
//     const selectdCity = useSelector((state : RootState) => state.selectCity);
//     // console.log(selectedCountry);

//     const [ cityList , setCityList ] = useState();

//     // const [options, setOptions] = useState<Country[]>([]);
//     const [options, setOptions] = useState<City[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [search, setSearch] = useState("");
//     const [visible, setVisible] = useState(false);

//     useEffect(() => {

//         (async () => {
//             try {
//                 setLoading(true);
//                 const res = await api.get("https://api.countrystatecity.in/v1/countries", {
//                     headers: {
//                         "X-CSCAPI-KEY": NEXT_PUBLIC_X_CSCAPI_KEY,
//                     },
//                 });

//                 setOptions(res.data);

//                 const defaultCountry =
//                     // res.data.find((c: Country) => c.name === defaultValue) ||
//                     res.data.find((c: Country) => c.name === "India");

//                 if (defaultCountry) {

//                     // setSelectedCity(defaultCountry.name);
//                     // setSearch(defaultCountry.name);

//                     // setSelectedCity(defaultCountry);
//                     dispatch(setSelectedCity(defaultCountry));
//                     setSearch(defaultCountry.name);
//                 }

//                 // dispatch(setSelectedCity(defaultCountry));
//                 // setSearch(defaultCountry.name);

//             } catch (err) {
//                 console.error("Failed to fetch countries:", err);
//                 setOptions([]);
//             } finally {
//                 setLoading(false);
//             }
//         })();

//     }, []);

//     useEffect(() => {

//         try {
//             // fetch(`https://api.countrystatecity.in/v1/countries/${code}/cities`, {
//             fetch(`https://api.countrystatecity.in/v1/countries/${selectedCountry?.iso2}/cities`, {
//                 method: "GET",
//                 headers: {
//                     // "X-CSCAPI-KEY": process.env.NEXT_PUBLIC_X_CSCAPI_KEY,
//                     "X-CSCAPI-KEY": NEXT_PUBLIC_X_CSCAPI_KEY,
//                 },
//                 redirect: "follow",
//             })
//                 .then((res) => res.json())
//                 .then((result) => {
//                     // console.log(result);
//                     setOptions(result);
//                     setCityList(result);
//                 });
//         } catch (error) {
//             console.error(error);
//         }

//     }, [selectedCountry])

//     const filteredOptions = options.filter((city) =>
//         city.name.toLowerCase().includes(search.toLowerCase())
//     );

//     // const openModal = (value : string) => {
//     //     if (visible) return;
//     //     setVisible(true);
//     //     setSearch(value);
//     // };

//     const openModal = () => {
//         if (visible) return;
//         setVisible(true);
//         // setSearch(selectedCountry || defaultValue);
//         setSearch(selectedCountry?.name);
//     };

//     const closeModal = () => {
//         setVisible(false);
//         setSearch("");
//     };

//     return (


//         <View>

//             <TextInput
//                 placeholder="Select Country"
//                 value={selectdCity?.name}
//                 mode="flat"
//                 keyboardType="phone-pad"
//                 left={<TextInput.Icon icon="map-marker" />}
//                 style={{ backgroundColor: '#ffffff' }}
//                 onPress={openModal}
//             />

//             <Portal>

//                 <Modal
//                     visible={visible}
//                     onDismiss={closeModal}
//                     contentContainerStyle={{ backgroundColor: "#ffffff", margin: 20, borderRadius: 12, maxHeight: '50%' }}
//                 >

//                     <View className="p-4 h-full" style={{ height: '100%' }}>

//                         <TextInput
//                             placeholder="Search country..."
//                             value={search}
//                             mode="flat"
//                             style={{ backgroundColor: '#ffffff' }}
//                             onChangeText={setSearch}
//                             autoFocus
//                         />

//                         <FlatList
//                             data={filteredOptions}
//                             keyExtractor={(item) => item.iso2}

//                             renderItem={({ item }) => (

//                                 <TouchableOpacity
//                                     onPress={() => {
//                                         dispatch(setSelectedCity(item));
//                                         closeModal();
//                                     }}
//                                 >

//                                     <View className="flex-row items-center gap-4" style={{ paddingHorizontal: 10, paddingVertical: 8 }}>
//                                         <Image
//                                             source={{ uri: `https://flagcdn.com/w40/${item.iso2.toLowerCase()}.png` }}
//                                             style={{ width: 40, height: 25 }}
//                                         />
//                                         <Text className="text-lg font-medium" style={{ fontSize: 18, fontWeight: 700 }}>{item.name}</Text>
//                                     </View>

//                                 </TouchableOpacity>
//                             )}

//                             ListEmptyComponent={
//                                 <View className="flex-1 items-center justify-center h-full">
//                                     <Text className="text-center mt-5">
//                                         {loading ? "Loading..." : "No countries found"}
//                                     </Text>
//                                 </View>
//                             }
//                         />

//                     </View>
//                 </Modal>

//             </Portal>

//         </View>
//         // </KeyboardAvoidingView>
//     );
// }


import api from "@/api";
import { setSelectedCity } from "@/reduxtoolkit/features/selectCity/citySlice";
import { AppDispatch, RootState } from "@/reduxtoolkit/store";
import { NEXT_PUBLIC_X_CSCAPI_KEY } from "@env";
import { useEffect, useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { HelperText, Modal, Portal, Text, TextInput } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

type City = {
    id: string | number;
    name: string;
};

interface Props {
    errorMsg?: string
}

export default function SelectCity({ errorMsg }: Props) {
    const dispatch = useDispatch<AppDispatch>();
    const selectedCountry = useSelector((state: RootState) => state.selectCountry);
    const selectedCity = useSelector((state: RootState) => state.selectCity);

    const [options, setOptions] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [visible, setVisible] = useState(false);

    const user = useSelector((state: RootState) => state.user);
    // console.log(user);
    // console.log(user?.address?.country?.code);

    useEffect(() => {

        let countryCode;

        // if (!selectedCountry?.iso2) return;
        if (selectedCountry?.iso2) {
            countryCode = selectedCountry?.iso2;
        } else if (user) {
            countryCode = user?.address?.country?.code;
        } else {
            countryCode = 'IN'
        }

        (async () => {
            try {
                setLoading(true);
                const res = await api.get(
                    // `https://api.countrystatecity.in/v1/countries/${selectedCountry.iso2}/cities`,
                    `https://api.countrystatecity.in/v1/countries/${countryCode}/cities`,
                    {
                        headers: {
                            "X-CSCAPI-KEY": NEXT_PUBLIC_X_CSCAPI_KEY,
                        },
                    }
                );

                setOptions(res.data);
            } catch (err) {
                console.error("Failed to fetch cities:", err);
                setOptions([]);
            } finally {
                setLoading(false);
            }
        })();

    }, [selectedCountry, user]);

    const filteredOptions = options.filter((city) =>
        city.name.toLowerCase().includes(search.toLowerCase())
    );

    const openModal = () => {
        if (visible) return;
        setVisible(true);
        setSearch(selectedCity?.name || "");
    };

    const closeModal = () => {
        setVisible(false);
        setSearch("");
    };

    return (

        <View>

            <TextInput
                placeholder="Select City"
                value={selectedCity?.name}
                mode="flat"
                style={{ backgroundColor: "#ffffff" }}
                onPressIn={openModal}
                left={<TextInput.Icon icon="map-marker" />}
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
                        maxHeight: "50%",
                    }}
                >

                    <View style={{ padding: 16 }}>

                        <TextInput
                            placeholder="Search city..."
                            value={search}
                            mode="flat"
                            style={{ backgroundColor: "#ffffff", marginBottom: 12 }}
                            onChangeText={setSearch}
                            autoFocus
                        />

                        <FlatList
                            data={filteredOptions}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (

                                <TouchableOpacity
                                    onPress={() => {
                                        dispatch(setSelectedCity(item));
                                        closeModal();
                                    }}
                                >
                                    <View
                                        style={{
                                            paddingVertical: 10,
                                            paddingHorizontal: 10,
                                            borderBottomWidth: 0.5,
                                            borderBottomColor: "#ccc",
                                        }}
                                    >
                                        <Text style={{ fontSize: 16 }}>{item.name}</Text>
                                    </View>
                                </TouchableOpacity>
                            )}

                            ListEmptyComponent={
                                <View style={{ padding: 20, alignItems: "center" }}>
                                    <Text>{loading ? "Loading..." : "No cities found"}</Text>
                                </View>
                            }
                        />

                    </View>
                </Modal>

            </Portal>

        </View>
    );
}
