import DateTimePicker from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import {
    TouchableOpacity,
    View
} from 'react-native';
import { HelperText, TextInput } from "react-native-paper";


interface Props {
    setFormattedDOB : any,
    errorMsg?: string
}


// export default function DatePickerInput({ setFormattedDOB, showPicker, setShowPicker }) {
export default function DatePickerInput({ setFormattedDOB, errorMsg } : Props) {

    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    // const [errorMsg, setErrorMsg] = useState("");

    const formatDate = (dateObj: any) => {
        return dateObj.toDateString(); // e.g., "Fri Sep 29 2000"
    };

    const customFormatDate = (dateObj: any) => {
        const options = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' };
        return dateObj.toLocaleDateString('en-GB', options); // "Fri, 29 Sep 2000"
    };

    const onChange = (event: any, selectedDate: any) => {
        setShowPicker(false);
        if (selectedDate) {
            setDate(selectedDate);

            const chosen = dayjs(selectedDate);
            const today = dayjs();
            const minDOB = today.subtract(125, 'year');

            if (!chosen.isBefore(today, 'day')) {
                // setErrorMsg("DOB must be before today");
                return;
            }

            if (!chosen.isAfter(minDOB, 'day')) {
                // setErrorMsg("Age must not be greater than 125 years");
                return;
            }

            setDate(selectedDate);
            setFormattedDOB(formatDate(selectedDate));
            // setErrorMsg("");

        }
    };

    useEffect(() => {
        setFormattedDOB(formatDate(date));
    }, [date])

    return (
        <View>
            
            <TouchableOpacity onPress={() => setShowPicker(true)}>
                <TextInput
                    placeholder="Select DOB"
                    left={<TextInput.Icon icon="calendar" />}
                    style={{ backgroundColor: '#ffffff', width: '100%' }}
                    editable={false}
                    value={customFormatDate(date)}
                    pointerEvents="none"
                />
            </TouchableOpacity>

            {showPicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={onChange}
                />
            )}

            {errorMsg !== "" && (
                <HelperText type="error" visible={errorMsg !== ''} >
                    {errorMsg}
                </HelperText>
            )}
        </View>
    );
}