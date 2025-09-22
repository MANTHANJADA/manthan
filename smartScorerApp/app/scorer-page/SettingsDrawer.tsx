import { View } from "react-native";
import { Button } from 'react-native-paper';

export default function SettingsDrawer() {
    return (
        <View className="px-4 py-6 gap-2">

            <Button
                mode="contained"
                onPress={() => console.log('Pressed')}
                style={{
                    borderRadius : 5,
                }}
                buttonColor="#0088ea33"
                // textColor={'#282D31'}
                textColor={'#494f55'}
            >
                Match Settings
            </Button>

            <Button
                mode="contained"
                onPress={() => console.log('Pressed')}
                style={{
                    borderRadius : 5,
                }}
                buttonColor="#0088ea33"
                // textColor={'#282D31'}
                textColor={'#494f55'}
            >
                Change Bowler
            </Button>

        </View>
    )
} 