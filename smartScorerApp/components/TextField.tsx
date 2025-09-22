import { View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';

interface TextField {
    placeholder: string,
    value: string,
    onChangeText: (text: string) => void,
    errorMsg?: string,
    left?: string,
    right?: string,
    secureTextEntry?: boolean,
    keyboardType?: any,
    onRightIconClick?: () => void,
    showPassword?: boolean,
}

export default function TextField({
    placeholder,
    value,
    onChangeText,
    errorMsg = '',
    left = '',
    right = '',
    secureTextEntry = false,
    keyboardType = 'default',
    onRightIconClick = () => {},

}: TextField) {
        
    return (
        <View>
            <TextInput
                placeholder={placeholder}
                value={value}
                mode="flat"
                secureTextEntry={secureTextEntry}
                left={left !== '' ? <TextInput.Icon icon={left} /> : undefined}
                right={right !== '' ? <TextInput.Icon icon={right} onPress={onRightIconClick}/> : undefined}
                style={{ backgroundColor: '#ffffff' }}
                onChangeText={onChangeText}
                error={errorMsg !== ''}
                keyboardType={keyboardType}
            />
            {
                errorMsg !== '' &&
                (
                    <HelperText type="error" visible={errorMsg !== ''}>
                        {errorMsg}
                    </HelperText>
                )
            }
        </View>
    );
}
