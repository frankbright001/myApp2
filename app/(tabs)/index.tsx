
import { View } from 'react-native';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Welcome from '@/components/Welcome';
//import MenuItems from '@/components/MenuItems';



export default function HomeScreen() {
  return (
    <>
      <View style={{ flex: 1, backgroundColor: '#495E57',}}>
        <Header />
        <Welcome />
        {/* <MenuItems /> */}
      </View>    
      <View style={{ backgroundColor: '#495E57' }}>
        <Footer />
      </View>
    </>

  );
}
