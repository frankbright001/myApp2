import React from 'react'
import { Image, Text, View } from 'react-native'

function Welcome() {
  return (
    <View>
        <View style={{ alignItems: 'center', justifyContent: 'center', padding: 20}} >
          <Image  source={require("@/assets/images/DB-BGRemove.png")}
          style={{ width: 250, height: 250 }}/>
          
          <Text style={{fontSize: 40, color: '#F4CE14', textAlign: 'center'}} >DeBrights Kitchen</Text>
          <Text style={{fontSize:18, color: '#F4CE14'}}>...every meal is a celebration of flavor and hospitality!</Text>
        </View>
        <View style={{ padding: 10, gap: 10}} >
          <Text style={{fontSize: 30, color: 'white'}}>Welcome 👋</Text>
          <Text style={{fontSize: 16, color: 'white'}} >
            DeBrights Kitchen provides you with an exceptional dining experience that 
            tantalizes your taste buds and leaves you craving for more. Our menu is a fusion of 
            traditional flavors and contemporary culinary artistry, crafted with the freshest 
            ingredients and a dash of love. Thank you for choosing DeBrights Kitchen - 
            where every meal is a celebration of flavor and hospitality..
          </Text>
        </View>
    </View>
  )
}

export default Welcome