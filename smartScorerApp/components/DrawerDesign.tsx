import { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
import { Text } from 'react-native-paper';

export default function DrawerDesign() {

    const [open, setOpen] = useState(false);

    return (
        <Drawer
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            renderDrawerContent={() => {
                return <Text>Drawer content</Text>;
            }}
        >
            <TouchableOpacity onPress={() => setOpen((prevOpen) => !prevOpen)} style={{ flexGrow: 1, marginTop: 250 }}>
                <Text>
                    {`${open ? 'Close' : 'Open'} drawer`}
                </Text>
            </TouchableOpacity>
        </Drawer>
    )
}