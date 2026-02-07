import { Alert, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function ImcScreen() {
    const [altura, setAltura] = useState(0)
    const [peso, setPeso] = useState(0)
    function calcular(){
        let IMC=(peso)/(altura*altura)
        if (IMC<18.5){
            Alert.alert("Alerta","Tu peso es demasiado bajo.")
        }else if(IMC>24.9){
            Alert.alert("Advertencia", "Tienes sobrepeso")
        }else{
            Alert.alert("Mensaje", "Tu peso es adecuado.")
        }
    }

    return (
        <View style={styles.container}>
            <Text>IMC</Text>
        <Image 
            source={require('../assets/images/perdida-de-peso.png')} 
            style={styles.img}
        />
        <TextInput
            placeholder='Ingresa tu altura: ' 
            style={styles.input}
            onChangeText={(texto)=>setAltura(+texto)}
            keyboardType='numeric'
            />
        
        <TextInput
            placeholder='Ingresa tu peso: ' 
            style={styles.input}
            onChangeText={(texto)=>setPeso(+texto)}
            keyboardType='numeric'
        />
        
        <Button title='Calcular'
            onPress={calcular}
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