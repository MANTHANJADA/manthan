import { Snackbar } from "react-native-paper";

interface SnackBar {
    snackbarVisible : boolean,
    setSnackbarVisible : any,
    snackbarType : string,
    snackbarMessage : string
}

export default function SnackBar({
    snackbarVisible,
    setSnackbarVisible,
    snackbarType,
    snackbarMessage,

} : SnackBar) {
    
    return (
        <Snackbar
            visible={snackbarVisible}
            onDismiss={() => setSnackbarVisible(false)}
            duration={3000}
            style={{
                backgroundColor: snackbarType === "error" ? "#d32f2f" : "#388e3c",
            }}
            action={{
                label: "✕",
                onPress: () => {
                    setSnackbarVisible(false);
                },
            }}
        >
            {snackbarMessage}
        </Snackbar>

    )
} 