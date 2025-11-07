import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

function Footer() {
  return (
    <View style={styles.footerContainer}>
        <Text style={styles.footerText} >All rights reserved by DeBrights Kitchen, 2025</Text>
    </View>
  )
}

export default Footer



const styles = StyleSheet.create({
  footerContainer: {
    
    backgroundColor: '#F4CE14',
    
  },

  footerText: {
    color: 'black',
    fontSize: 15,
    textAlign: 'center',
    fontWeight: 'bold',
  }
})