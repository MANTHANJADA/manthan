// app/components/CustomDrawerContent.tsx
import { RootState } from '@/reduxtoolkit/store';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { List } from 'react-native-paper';
import { useSelector } from 'react-redux';

export default function CustomDrawerContent(props) {

    const router = useRouter();

    const [expanded, setExpanded] = useState(true);

    const handlePress = () => setExpanded(!expanded);

    const user = useSelector((state: RootState) => state.user);

    const navigation = useNavigation();

    // const closeDrawer = () => {
    //     navigation.dispatch(DrawerActions.closeDrawer());
    // };

const editprofile = () => {
    router.navigate('/organizer-deshboard/editprofile');
};
const org = () => {
    router.navigate('/organizer-deshboard/page')
};
const Ecosystem = () => {
    router.navigate('/organizer-deshboard/Ecosystem')
}
const LookingFor = () => {
    router.navigate('/organizer-deshboard/LookingFor')
}
// const pointstable=()=>{
//     router.navigate('/organizer-deshboard/pointstable')
// // }
// const stats =()=>{
//     router.navigate('/organizer-deshboard/stats')
// }

const sponser =()=>{
    router.navigate('/organizer-deshboard/sponser')
}
const deskboard=()=>{
    router.navigate('/organizer-deshboard/deskboard')
}
const complete_auction =()=>{
    router.navigate('/organizer-deshboard/complete_auction')
}
const Upcoming_auction =()=>{
    router.navigate('/organizer-deshboard/Upcoming_auction')
}
    return (

        // <DrawerContentScrollView 
        //     {...props} 
        //       contentContainerStyle={{ paddingHorizontal: 0, paddingVertical: 0, flex: 1 }}
        //     style={{ paddingHorizontal : 0 }}
        // >

        //   <View className='bg-slate-600 w-full m-0 p-0 px-0'>
        //     <Text>Something</Text>
        //   </View>
        // </DrawerContentScrollView>

        <DrawerContentScrollView
            {...props}
        >
            <View className="w-full">

                <View className='p-4 flex-row items-center gap-4 bg-[#B3DFFF] rounded-md'>

                    <View className="w-16 h-16 rounded-md">
                        <Image
                            // source={{ uri: 'https://www.smartscorer.com/backend/profile/players/90toMCTyHDmV1zX_67f5f85eaf39f.jpg' }}
                            source={{ uri: user?.userProfile }}
                            className="w-full h-full rounded-md"
                            resizeMode="cover"
                        />  
                    </View>

                    <View className='items-start'>
                        <Text className="text-lg font-medium color-[#0068B3] uppercase">
                            {/* Boss */}
                            {user?.userName}
                        </Text>
                        <Text className="text-lg font-medium color-[#0088EA]">
                            View Profile
                        </Text>
                    </View>
                </View>

                <View className='w-full p-4 border-b border-[#555555] gap-6'>

              <Text className='font-semibold color-[#555555]'   onPress={editprofile}>Edit Profile</Text>
                    

                    <Link href={'/auth/signin'}>
                        <Text className='font-semibold color-[#555555]'>Dashboard</Text>
                    </Link>

                    {/* <Link href={'/auth/signin'}> */}
                        <Text className='font-semibold color-[#555555]' onPress={org}>Organizer Dashboard</Text>
                    {/* </Link> */}

                    <Link href={'/auth/signin'}>
                        <Text className='font-semibold color-[#555555]'>Create Match</Text>
                    </Link>

                    <View className='flex-row gap-2'>
                        <MaterialCommunityIcons name="logout" size={20} color="#ff8686" />
                        <Text className='font-semibold color-[#ff8686]'>Logout</Text>
                    </View>

                </View>

                {/* <View className='w-full p-4 border-b border-[#555555] gap-6'> */}
                <View className='w-full p-4 border-b border-[#555555] gap-1'>

                    <View className='flex-row gap-2'>
                        <Text className='font-semibold color-[#0088EA]'>Naigate to</Text>
                        <MaterialCommunityIcons name="arrow-right" size={20} color="#0088EA" />
                    </View>

                    {/* <List.Section title="Accordions"> */}

                    {/* <List.Accordion
                        title="Uncontrolled Accordion"
                        style={{ margin : 0, padding : 0 }}
                        containerStyle={{ margin : 0, padding : 0 }}
                        contentStyle={{ margin : 0, padding : 0 }}
                    >
                        <List.Item title="First item" />
                        <List.Item title="Second item" />
                    </List.Accordion> */}


                    <List.Accordion
                        title="Live Scores"
                        style={{ paddingVertical: 0, paddingRight: 0, paddingLeft: 0 }}
                        containerStyle={{ marginVertical: 0 }}
                        contentStyle={{ paddingLeft: 0 }}
                        titleStyle={{ fontSize: 14.50, fontWeight: 600, color: '#555555' }}
                    >

                        <List.Item
                            title="Matches"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            // onPress={() => console.log('pressed')}
                            onPress={Ecosystem}
                        />

                        <List.Item
                            title="Tournaments"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            // onPress={pointstable}
                            // onPress={stats}
                            onPress={sponser}
                        />

                        <List.Item
                            title="My Matches"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                        />

                    </List.Accordion>

                    <List.Accordion
                        title="Auction"
                        style={{ paddingVertical: 0, paddingRight: 0, paddingLeft: 0 }}
                        containerStyle={{ marginVertical: 0 }}
                        contentStyle={{ paddingLeft: 0 }}
                        titleStyle={{ fontSize: 14.50, fontWeight: 600, color: '#555555' }}
                    >

                        <List.Item
                            title="Dashboard"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            // onPress={() => console.log('pressed')}
                            onPress={deskboard}
                        />

                        <List.Item
                            title="Today Auction"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                        />

                        <List.Item
                            title="Upcoming Auction"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            onPress={Upcoming_auction}
                           />

                        <List.Item
                            title="Completed Auction"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            onPress={complete_auction}
                        />

                    </List.Accordion>

                    <List.Accordion
                        title="Network"
                        style={{ paddingVertical: 0, paddingRight: 0, paddingLeft: 0 }}
                        containerStyle={{ marginVertical: 0 }}
                        contentStyle={{ paddingLeft: 0 }}
                        titleStyle={{ fontSize: 14.50, fontWeight: 600, color: '#555555' }}
                    >

                        <List.Item
                            title="Ecosystem"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            // onPress={() => console.log('pressed')}
                            onPress={Ecosystem}
                        />

                        <List.Item
                            title="Looking for"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            onPress={LookingFor}
                        />

                    </List.Accordion>

                    <List.Accordion
                        title="Add Ons"
                        style={{ paddingVertical: 0, paddingRight: 0, paddingLeft: 0 }}
                        containerStyle={{ marginVertical: 0 }}
                        contentStyle={{ paddingLeft: 0 }}
                        titleStyle={{ fontSize: 14.50, fontWeight: 600, color: '#555555' }}
                    >

                        <List.Item
                            title="Power Promote"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                            onPress={() => console.log('pressed')}
                        />

                        <List.Item
                            title="Super Sponsor"
                            style={{ paddingVertical: 0, paddingHorizontal: 0, margin: 0, marginVertical: 0 }}
                            titleStyle={{ margin: 0, padding: 0, fontSize: 15, fontWeight: 600, color: '#555555' }}
                        />

                    </List.Accordion>

                    {/* <List.Accordion
                        title="Controlled Accordion"
                        left={props => <List.Icon {...props} icon="folder" />}
                        expanded={expanded}
                        onPress={handlePress}>
                        <List.Item title="First item" />
                        <List.Item title="Second item" />
                    </List.Accordion> */}
                    {/* </List.Section> */}

                </View>

                <View className='w-full p-4 gap-6'>

                    <Text className='font-semibold color-[#0088EA]'>Need Help?</Text>

                    <Link href={'/auth/signin'}>
                        <Text className='font-semibold color-[#555555]'>Tournament's Guid</Text>
                    </Link>

                    <Link href={'/auth/signin'}>
                        <Text className='font-semibold color-[#555555]'>FAQ</Text>
                    </Link>

                    <Link href={'/auth/signin'}>
                        <Text className='font-semibold color-[#555555]'>Contact Us</Text>
                    </Link>

                    {/* <Button
                        mode="outlined"
                        style={{
                            flex: 1,
                            borderRadius: 5,
                            borderColor: '#0088ED'
                        }}
                        textColor="#0088ED"
                        onPress={closeDrawer}
                    >
                        CLOSE
                    </Button> */}

                </View>

            </View>
        </DrawerContentScrollView>
    );
}

