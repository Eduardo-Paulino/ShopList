import { useState } from "react"
import {Button, StyleSheet, TextInput, View} from "react-native"

export default function ItemInput (props) {
    const [enteredItemText, setEnteredItemTex] = useState('');

    function onPressButtonHandler(enteredItemText){
        props.onPress(enteredItemText)
        setEnteredItemTex('');
    }

    return(
        <View style={styles.container}>
            <View style={styles.textInputContainer}>
                <TextInput
                style={styles.textInput}
                placeholder="Escriba el articulo"
                onChangeText={(enteredText) => setEnteredItemTex(enteredText)}
                value={enteredItemText}/>
            </View>
            <Button 
                title="Agregar"
                onPress={onPressButtonHandler}
            />
        </View>
    );
}

const styles = StyleSheet.create ({
    container: {
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center'
    },
    textInputContainer: {
        flex: 1,
        borderColor: 'grey',
        borderRadius: 16,
        borderWidth: 1,
        backgroundColor: 'lightgrey',
    },
    textInput: {
        fontSize: 16,
    },
})