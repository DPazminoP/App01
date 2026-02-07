import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useActionState, useState } from 'react'


export default function TempScreen() {
    const [temperaturaC, setTemperaturaC] = useState(0)
    const [temperaturaF, setTemperaturaF] = useState(0)
    
    function calcularT(){
        let temperaturaF=(temperaturaC*1.8)+32
        Alert.alert("Advertencia", "Eso equivale a "+temperaturaF+" °F")
        return temperaturaF;
    }
    
    
    
    return (
        <View  style={styles.container}>
            <Text>°C a °F</Text>
        <TextInput
                    placeholder='Temperatura en °C : ' 
                    style={styles.input}
                    onChangeText={(texto)=>setTemperaturaC(+texto)}
                    keyboardType='numeric'
        />

        <Text>{temperaturaF}</Text>

        <Button title='Calcular'
            onPress={calcularT}
        />
        

        </View>
    )
}

const styles = StyleSheet.create({

    input:{
        fontSize: 30,
    },
    
    img:{
        width: 150,
        height: 150,    

    },
    
    container: {
        flex: 1,
        backgroundColor: '#410909',
        alignItems: 'center',
        justifyContent: 'center',
    },
})