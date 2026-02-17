import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
export default function HomeScreen() {
  return (
    <ScrollView style={style.container}>
      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/Castorice.jpg')}></Image>
        <Text style={style.text}>Castorice Aetherion</Text>
        <Text style={style.text}>00000047219</Text>
      </View>

      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/Cyrene.jpg')}></Image>
        <Text style={style.text}>Cyrene Luminaire</Text>
        <Text style={style.text}>00000058304</Text>
      </View>

      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/Himeko.jpg')}></Image>
        <Text style={style.text}>Himeko Murata</Text>
        <Text style={style.text}>00000011089</Text>
      </View>

      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/Sparxie.jpg')}></Image>
        <Text style={style.text}>Sparkle (Hanabi)</Text>
        <Text style={style.text}>00000076231</Text>
      </View>

      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/TheHerta.jpg')}></Image>
        <Text style={style.text}>The Herta</Text>
        <Text style={style.text}>00000099012</Text>
      </View>

      <View style={style.Box}>
        <Image style={style.img} source={require('../../assets/images/Profile/Tribbie.jpg')}></Image>
        <Text style={style.text}>Tribbie Astrella</Text>
        <Text style={style.text}>00000034877</Text>
      </View>

      
    </ScrollView>
  );
}

const style = StyleSheet.create({
  container:{
    flex:1,
    padding:30,
  },
  img:{
    width:'100%',
    height:200,
    resizeMode:'contain'
  },
  text:{
    width:'100%',
    textAlign:'center',
    fontSize:24
  },
  Box:{
    padding:20
  }
});


