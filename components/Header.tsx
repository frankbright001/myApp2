import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

function Header() {
  return (
    <View style={styles.headerContainer}>
       <Text style={styles.headerText} >DeBrights Kitchen</Text>
    </View>
  )
}

export default Header


const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#F4CE14',
  },

  headerText: {
    color: 'black',
    fontSize: 25,
    textAlign: 'center',
    padding: 40,
    fontWeight: 'bold',
  }
})