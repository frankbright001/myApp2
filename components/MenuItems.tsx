import React from 'react'
import { ScrollView, Text, View,  } from 'react-native';

const menuItemsToDisplay = [
    'Hummus \n Burger \n Corn Beef \n Moutabal \n Falafel \n Fried Chicken \n Chicken Pie \n Onion Pie \n Marinated Olives \n Kofta \n Eggplant Salad \n Lentil Burger \n Smoked Salmon \n Kofta Burger \n Turkish Kebab \n Fries \n Buttered Rice \n Bread Sticks \n Pita Pocket \n Lentil Soup \n Greek Salad \n Rice Pilaf \n Baklava \n Tartufo \n Tiramisu \n Panna Cotta \n Pita Pocket \n Lentil Soup \n Greek Salad \n Rice Pilaf \n Baklava \n Tartufo \n Tiramisu \n Panna Cotta',
];

function MenuItems() {
  return (
    
    <ScrollView  style={{ backgroundColor: '#495E57'}} >
        <View style={{ padding: 20, gap: 20}} >
            <Text style={{fontSize:38, color: '#EDEFEE', flexWrap: 'wrap'}} >
                Our Menu Items
            </Text>
            <Text style={{color: '#F4CE14', fontSize: 24}} >
                {menuItemsToDisplay[0]}
            </Text>
        </View>
    </ScrollView>
    
  )
}

export default MenuItems