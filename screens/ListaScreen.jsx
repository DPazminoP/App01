import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function ListaScreen(style={}) {
    let videojuegos=["Super Mario", "Resident Evil 3", "Megaman X8", "Devil May Cry 4", "Darkstalkers",
        "Sonic The Edgedog Sega", "Bomberman 4", "20XX", "Duel Links", "Pokemon Blanco",
                    "Mario Kart Wii","Donkey Kong Country", "Devil May Cry 3", "Pro Evolution Soccer 2016",
                    "Naruto Ultimate Ninja Storm 3", "Super Smash Bros", "Pokken Tournament",
                    "The King of Fighters 92", "Mortal Kombat IV", "Super Mario 2", "Yoshi's Island", 
                    "Tetris", "Jewelry", "Battle City", "Pokemon Ultra Sol", "Street Fighter IV",
                    "Elevator swift", "Fifa 21", "King Of Fighters XIII" 
    ]
    return (
        <View style={styles.container}>
            <Text style={{fontSize:40}} >ListaScreen</Text>

            <FlatList 
                
                data={videojuegos}
                renderItem={({item})=>
                    <TouchableOpacity>
                        <Text style={styles.list}>{item}</Text>
                    </TouchableOpacity>
                    
                }
            />

        
            <StatusBar />
        
        </View>
    )
}

const styles = StyleSheet.create({
    list:{
        backgroundColor:'#420505',
        fontSize:25,
        color:'#857c18',
        width:500,
        height: 100,
        padding:20,
        borderRadius:20,

    },
    container:{
        
        flex: 1,
        backgroundColor: '#383131',
        alignItems: 'center',
        justifyContent: 'center',
    },
})