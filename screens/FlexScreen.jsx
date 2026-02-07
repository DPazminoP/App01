import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FlexScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.parte1}>
                <Text>Parte 1</Text>
            </View>
            
            <View style={styles.parte2}>
                <Text>Parte 2</Text>
                <View style={{flex:1, backgroundColor:'#d66868ff'}}>

                </View>

                <View style={{flex:1, backgroundColor:'rgb(16, 105, 143)'}}>

                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    parte1:{
        backgroundColor:'#4e0505',
        flex:5
    },
    parte2:{
        backgroundColor:'#0e5032',
        flex:2

    },
    container:{
        //justifyContent:'center',
        //alignItems:'center'
        flex:1,
        flexDirection:'row' //hace que la pantalla se divida horizontalmente
        

    }
})