import { Alert, Button, StyleSheet, Text, TextInput, Vibration, View } from 'react-native'
import React, { useState } from 'react'

//CREAR UN PROGRAMA QUE CALCULE EL PRECIO Y EL DESCUENTO DE UN BOLETO DE AVION
//EL PROGRAMA NECESITA LA EDAD DEL PASAJERO Y EL PRECIO DEL BOLETO
//EDAD>65 AÑOS, BOLETO CUESTA LA MITAD
//EDAD<18 AÑOS Y EL BOLETO CUESTA M[AS DE $100, SE APLICA 15% DE DESCUENTO
export default function CalcularScreen() {
    
    const [edad, setedad] = useState()
    const [boleto, setboleto] = useState()

    function calcular(){
        let precioBoleto = boleto
        if(edad>65){
            precioBoleto = boleto/2;

        }else if(edad<18 && boleto>100){
            precioBoleto = boleto - (boleto*0.15)
        }

        Alert.alert("Mensaje", "El valor del boleto es: $ "+precioBoleto)
        Vibration.vibrate(500)

        limpiar()

    }

    function limpiar(){
        setedad("")
        setboleto("")
    }
    
    return (
        <View style={styles.container}>
        <Text>Calcular Descuento</Text>
        <Text style={{fontSize:40}}>{edad}</Text>
        <TextInput
            placeholder='Ingresa tu edad: ' 
            style={styles.input}
            keyboardType='numeric'
            onChangeText={setedad}
            value={edad}
        />
        <TextInput
            placeholder='Precio del boleto'
            style={styles.input}
            keyboardType='numeric'
            onChangeText={setboleto}
            value={boleto}
            
            
        />
        <Button
            title='Calcular'
            style={styles.button}
            onPress={calcular}
        />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#0e3605',
        justifyContent:'center',
        alignItems:'center'
        
        

    },
    input:{
        fontSize:30,
        backgroundColor:'#050404',
        width:"80%",
        height:100,
        borderRadius:30
        

    },

    button:{

    }

})