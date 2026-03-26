import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, Image, ScrollView, Modal, ActivityIndicator, TextInput, FlatList } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';
import { useState } from 'react';
import VideoPlayer from 'react-native-video-player';
import Video from 'react-native-video';

const screenWidth = Dimensions.get('window').width;
const imageFile = require("./src/assets/imageFor1.jpg");
const VideoFile = require("./src/assets/video.mp4")

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  console.log(Dimensions.get("screen"));

  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState("Hemant");

  type ItemData = {
    id: string;
    title: string;
    des: string;
  };

  const DATA: ItemData[] = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'First Item',
      des: 'description Item1',
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      title: 'Second Item',
      des: 'description Item2',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      title: 'Third Item',
      des: 'description Item3',
    },
  ];

  type ItemProps = { title: string, des: string };

  const Item = ({ title, des }: ItemProps) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.des}>{des}</Text>
    </View>
  );


  return (
    // <SafeAreaProvider>
    //   <SafeAreaView style={styles.container}>
    //     <>
    //       <StatusBar backgroundColor="yellow" barStyle="dark-content" />
    //       <Text style={{ backgroundColor: "red", fontSize: 30 }}>content of the native</Text>
    //       <Text style={{ backgroundColor: "yellow", fontSize: 30, }} >This is the second content of the native</Text>
    //     </>
    //     <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
    //       {loading && (
    //         <>
    //           <ActivityIndicator size='large' color="red" animating={true}></ActivityIndicator>
    //           <Text style={{ fontSize: 30 }}>Loading....</Text>
    //         </>
    //       )}
    //       <View style={{ marginTop: 20, backgroundColor: "red" }}>
    //         <Button onPress={() => setLoading(!loading)} title={loading ? "Stop Loader" : "Start Loader"} ></Button>
    //       </View>
    //     </View>
    //   </SafeAreaView>
    // </SafeAreaProvider>


    // <ScrollView horizontal={true} >
    //   <Text style={{ fontSize: 50, backgroundColor: "red" }} >Hello bro what are you thinking</Text>
    //   <Text style={{ fontSize: 50, backgroundColor: "red" }} >Hello bro what are you thinking</Text>
    //   <Button title='Press me' ></Button>
    //   <Button title='Press me too' ></Button>
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Text style={{ fontSize: 50, backgroundColor: "red" }} >Hello bro what are you thinking</Text>
    //   <Text style={{ fontSize: 50, backgroundColor: "red" }} >Hello bro what are you thinking</Text>
    //   <Button title='Press me' ></Button>
    //   <Button title='Press me too' ></Button>
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    //   <Image style={{ width: screenWidth, backgroundColor: "red", objectFit: "cover", height: 200 }} resizeMode="contain" source={imageFile} />
    // </ScrollView>





    // <View style={styles.main} >
    //   <View>
    //     <Modal visible={openModal} transparent={true} animationType="slide">
    //       <View style={styles.modalContainer} >
    //         <View style={styles.textContainer}>
    //         <Text style={styles.textHeading}>code by step by step</Text>
    //         <Button onPress={()=>setOpenModal(false)} title='Close Modal' ></Button>
    //         </View>
    //       </View>
    //     </Modal>
    //   </View>
    //   <View style={styles.openModal} >
    //     <Button onPress={()=>setOpenModal(true)} title='Open Modal'></Button>
    //   </View>
    // </View>



    // <SafeAreaProvider>
    //   <SafeAreaView style={{ flex: 1 }}>
    //     <View style={{ backgroundColor: "#313030", flex: 1, height: 500, padding: 8 }}>
    //       <Text style={{ color: "white", fontSize: 30 }}>Handle Input</Text>
    //       <TextInput
    //         value={name}
    //         placeholder='Enter Your Name'
    //         style={{ backgroundColor: "salmon", marginTop: 2, paddingLeft: 15, fontSize: 20, borderRadius: 10, color: "white" }}
    //         onChangeText={(e) => setName(e)}
    //       />
    //       <Text style={{ color: "white", fontSize: 30 }}>Your name is : {name}</Text>
    //       <View style={{ marginTop: 10, borderRadius: 10 }}>

    //         <Button onPress={() => setName("")} title='Clear Input'></Button>
    //       </View>
    //     </View>
    //   </SafeAreaView>
    // </SafeAreaProvider>


    // <SafeAreaProvider>
    //   <SafeAreaView style={{ flex: 1 }}>
    //     <View style={{ backgroundColor: "#313030", flex: 1, height: 500, padding: 8 }}>
    //       <Text style={{ color: "white", fontSize: 30 }}>FlatList Example</Text>
    //       <View>
    //         <FlatList
    //           data={DATA}
    //           renderItem={({ item }) => <Item title={item.title} des={item.des} />}
    //           keyExtractor={item => item.id}
    //         />
    //       </View>
    //     </View>
    //   </SafeAreaView>
    // </SafeAreaProvider>





    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ backgroundColor: "#313030", flex: 1, height: 500, padding: 8 }}>
          <Text style={{ color: "white", fontSize: 30 }}>Video Handling</Text>
          <ScrollView>
          <View>
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
             <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
             <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
             <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={{ width: '100%', aspectRatio: 16 / 10 }}
              controls
              muted={false}
              resizeMode="contain"
            />
            
          </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>




  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  main: {
    flex: 1
  },
  openModal: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 50,
    padding: 20,
  },
  modalContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  textContainer: {
    backgroundColor: "#ffff",
    padding: 30,
    borderRadius: 20,
    shadowColor: "black",
    elevation: 5
  },
  textHeading: {
    fontSize: 30,
    marginBottom: 20
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 5,
    marginHorizontal: 8,
  },
  des: {
    fontSize: 20
  },
  title: {
    fontSize: 32,
  },

});

export default App;
