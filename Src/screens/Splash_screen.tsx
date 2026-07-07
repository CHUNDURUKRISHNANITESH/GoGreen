import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions, StyleSheet, TouchableOpacity, ImageBackground, Image, } from 'react-native';

const { width, height } = Dimensions.get('window');


export default function Splash_screen({ navigation }: any) {
  const [scrollX, setScrollX] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const pages = [
    {
      key: 'welcome',
      component:
        <ImageBackground source={require('../assets/Rectangle.png')} style={styles.background}>
          <Text style={{ marginTop: '-25%', marginLeft: '14%', fontSize: 62, fontFamily: 'Poppins-Regular', fontWeight: 'bold', color: '#2D6936', transform: [{ scaleX: 1.2 }, { scaleY: 1.0 }] }}>Welcome</Text>
          <View style={{ marginTop: 10, marginLeft: 18 }}>
            <Text style={{ fontSize: 24, color: '#2D6936', fontFamily: 'Poppins-Regular' }} > we're glad that that </Text>
            <Text style={{ fontSize: 24, color: '#2D6936', fontFamily: 'Poppins-Regular' }} > you are here </Text>
          </View>
          <TouchableOpacity style={{ marginTop: '95%', marginLeft: '44%', backgroundColor: '#47734D', width: '50%', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 10 }} onPress={() => flatListRef.current?.scrollToIndex({ index: 1 })}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Lets get started</Text>
          </TouchableOpacity>
        </ImageBackground>
    },
    {
      key: 'discover',
      component:
        <View style={{ height: '100%', backgroundColor: 'rgba(231 232 227)' }}>
          <Image source={require('../assets/image1.png')} style={{ marginLeft: '-1%', width: '120%', height: 160, marginTop: '30%' }} />
          <View style={{ marginTop: 70, justifyContent: 'center', alignItems: 'center', marginLeft: '-5%' }}>
            <Text style={{ fontSize: 25, fontFamily: 'Poppins-Regular', fontWeight: 'bold', color: '#2D6936', transform: [{ scaleX: 1.3 }, { scaleY: 1.2 }] }}> Discover Your Type</Text>
            <Text style={{ fontSize: 25, fontFamily: 'Poppins-Regular', fontWeight: 'bold', color: '#2D6936', transform: [{ scaleX: 1.3 }, { scaleY: 1.2 }] }}> Of Plant</Text>
          </View>
          <View style={{ marginLeft: '5%', marginTop: 40, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontFamily: 'Poppins-Regular', color: '#2D6936' }} > Tips N Tricks to grow a </Text>
            <Text style={{ fontSize: 24, fontFamily: 'Poppins-Regular', color: '#2D6936' }} > healthy plant </Text>
          </View>
          <TouchableOpacity style={{ marginTop: '33%', marginLeft: '59%', width: '37%', backgroundColor: '#47734D', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 10 }} onPress={() => flatListRef.current?.scrollToIndex({ index: 2 })}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }} > Continue </Text>
          </TouchableOpacity>
        </View>
    },
    {
      key: 'connect',
      component:
        <View style={{ height: '100%', backgroundColor: 'rgba(231 232 227)' }}>
          <Image source={require('../assets/image3.png')} style={{ marginLeft: '20%', width: 250, height: 250, marginTop: '25%' }} />
          <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 30 }}>
            <Text style={{ fontSize: 30, fontFamily: 'Poppins-Regular', fontWeight: 'bold', color: '#2D6936' }}> Connect With Other</Text>
            <Text style={{ fontSize: 30, fontFamily: 'Poppins-Regular', fontWeight: 'bold', color: '#2D6936'}}> Plant Lovers</Text>
          </View>
          <Text style={{ fontSize: 18, fontFamily: 'Poppins-Regular', marginTop: 35, color: '#2D6936', marginLeft: '36%', transform: [{ scaleX: 1.4 }, { scaleY: 1.2 }] }} > Join A Community </Text>
          <TouchableOpacity style={{ paddingLeft: '5%', marginTop: '29%', marginLeft: '48.5%', width: '47%', backgroundColor: '#47734D', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 10 }} onPress={() => navigation.replace('Login')}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }} > Create Account </Text>
          </TouchableOpacity>
        </View>
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <FlatList ref={flatListRef} data={pages} horizontal pagingEnabled showsHorizontalScrollIndicator={true}
        keyExtractor={(item) => item.key} renderItem={({ item }) => <View style={{ width, height }}>{item.component}</View>}
        onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)} scrollEventThrottle={16} />

      <View style={styles.scrollBarContainer}>
        {pages.map((_, index) => {
          const isActive = Math.round(scrollX / width) === index;
          return (
            <View key={index}
              style={[
                styles.scrollSegment,
                isActive ? styles.activeSegment : styles.inactiveSegment,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '95%',
    justifyContent: 'center',
    backgroundColor: 'rgba(231 232 227)'
  },
  scrollBarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    marginBottom: '8%',
  },
  scrollSegment: {
    width: 40,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 6,
  },
  activeSegment: {
    width: '15%',
    backgroundColor: '#2D6936',
  },
  inactiveSegment: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ccc',
  },
});


// import React, { useRef, useState } from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Dimensions,
//   StyleSheet,
//   TouchableOpacity,
//   ImageBackground,
//   Image,
// } from 'react-native';

// const { width, height } = Dimensions.get('window');

// export default function Splash_screen({ navigation }: any) {

//   const [scrollX, setScrollX] = useState(0);

//   const flatListRef = useRef<FlatList>(null);

//   const pages = [
//     {
//       key: 'welcome',

//       component:

//         <ImageBackground
//           source={require('../assets/Rectangle.png')}
//           style={styles.background}
//         >

//           <Text style={styles.welcomeText}>
//             Welcome
//           </Text>

//           <View style={styles.welcomeSubContainer}>

//             <Text style={styles.welcomeSubText}>
//               we're glad that that
//             </Text>

//             <Text style={styles.welcomeSubText}>
//               you are here
//             </Text>

//           </View>

//           <TouchableOpacity
//             style={styles.startBtn}
//             onPress={() =>
//               flatListRef.current?.scrollToIndex({ index: 1 })
//             }
//           >

//             <Text style={styles.btnText}>
//               Lets get started
//             </Text>

//           </TouchableOpacity>

//         </ImageBackground>
//     },

//     {
//       key: 'discover',

//       component:

//         <View style={styles.discoverContainer}>

//           <Image
//             source={require('../assets/image1.png')}
//             style={styles.discoverImage}
//           />

//           <View style={styles.discoverHeadingContainer}>

//             <Text style={styles.discoverHeading}>
//               Discover Your Type
//             </Text>

//             <Text style={styles.discoverHeading}>
//               Of Plant
//             </Text>

//           </View>

//           <View style={styles.discoverSubContainer}>

//             <Text style={styles.discoverSubText}>
//               Tips N Tricks to grow a
//             </Text>

//             <Text style={styles.discoverSubText}>
//               healthy plant
//             </Text>

//           </View>

//           <TouchableOpacity
//             style={styles.continueBtn}
//             onPress={() =>
//               flatListRef.current?.scrollToIndex({ index: 2 })
//             }
//           >

//             <Text style={styles.btnText}>
//               Continue
//             </Text>

//           </TouchableOpacity>

//         </View>
//     },

//     {
//       key: 'connect',

//       component:

//         <View style={styles.connectContainer}>

//           <Image
//             source={require('../assets/image3.png')}
//             style={styles.connectImage}
//           />

//           <View style={styles.connectHeadingContainer}>

//             <Text style={styles.connectHeading}>
//               Connect With Other
//             </Text>

//             <Text style={styles.connectHeading}>
//               Plant Lovers
//             </Text>

//           </View>

//           <Text style={styles.communityText}>
//             Join A Community
//           </Text>

//           <TouchableOpacity
//             style={styles.createBtn}
//             onPress={() => navigation.replace('Login')}
//           >

//             <Text style={styles.btnText}>
//               Create Account
//             </Text>

//           </TouchableOpacity>

//         </View>
//     },
//   ];

//   return (

//     <View style={{ flex: 1 }}>

//       <FlatList
//         ref={flatListRef}
//         data={pages}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={true}
//         keyExtractor={(item) => item.key}
//         renderItem={({ item }) => (
//           <View style={{ width, height }}>
//             {item.component}
//           </View>
//         )}

//         onScroll={(e) =>
//           setScrollX(e.nativeEvent.contentOffset.x)
//         }

//         scrollEventThrottle={16}
//       />

//       <View style={styles.scrollBarContainer}>

//         {pages.map((_, index) => {

//           const isActive =
//             Math.round(scrollX / width) === index;

//           return (

//             <View
//               key={index}
//               style={[
//                 styles.scrollSegment,
//                 isActive
//                   ? styles.activeSegment
//                   : styles.inactiveSegment,
//               ]}
//             />

//           );
//         })}

//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   background: {
//     flex: 1,
//     width: width,
//     height: height,
//     justifyContent: 'center',
//     backgroundColor: 'rgba(231 232 227)',
//   },

//   welcomeText: {
//     marginTop: -height * 0.25,
//     marginLeft: width * 0.14,
//     fontSize: width * 0.15,
//     fontFamily: 'Poppins-Regular',
//     fontWeight: 'bold',
//     color: '#2D6936',
//     transform: [{ scaleX: 1.2 }, { scaleY: 1.0 }],
//   },

//   welcomeSubContainer: {
//     marginTop: height * 0.01,
//     marginLeft: width * 0.05,
//   },

//   welcomeSubText: {
//     fontSize: width * 0.058,
//     color: '#2D6936',
//     fontFamily: 'Poppins-Regular',
//   },

//   startBtn: {
//     marginTop: height * 0.42,
//     marginLeft: width * 0.44,
//     backgroundColor: '#47734D',
//     width: width * 0.50,
//     paddingVertical: height * 0.015,
//     paddingHorizontal: width * 0.08,
//     borderRadius: width * 0.025,
//   },

//   btnText: {
//     color: 'white',
//     fontSize: width * 0.045,
//     fontWeight: 'bold',
//   },

//   discoverContainer: {
//     borderColor:'red',
//     height: height,
//     backgroundColor: 'rgba(231 232 227)',
//     marginBottom:70
//   },

//   discoverImage: {
//     marginLeft: -width * 0.01,
//     width: width * 1.2,
//     height: height * 0.20,
//     marginTop: height * 0.30,
//   },

//   discoverHeadingContainer: {
//     marginTop: height * 0.08,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: -width * 0.05,
//   },

//   discoverHeading: {
//     fontSize: width * 0.06,
//     fontFamily: 'Poppins-Regular',
//     fontWeight: 'bold',
//     color: '#2D6936',
//     transform: [{ scaleX: 1.3 }, { scaleY: 1.2 }],
//   },

//   discoverSubContainer: {
//     marginLeft: width * 0.05,
//     marginTop: height * 0.05,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   discoverSubText: {
//     fontSize: width * 0.058,
//     fontFamily: 'Poppins-Regular',
//     color: '#2D6936',
//   },

//   continueBtn: {
//     marginTop: height * 0.24,
//     marginLeft: width * 0.59,
//     width: width * 0.37,
//     backgroundColor: '#47734D',
//     paddingVertical: height * 0.015,
//     paddingHorizontal: width * 0.08,
//     borderRadius: width * 0.025,
//   },

//   connectContainer: {
//     height: height,
//     backgroundColor: 'rgba(231 232 227)',
//   },

//   connectImage: {
//     marginLeft: width * 0.20,
//     width: width * 0.65,
//     height: height * 0.30,
//     marginTop: height * 0.25,
//   },

//   connectHeadingContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: height * 0.04,
//   },

//   connectHeading: {
//     fontSize: width * 0.07,
//     fontFamily: 'Poppins-Regular',
//     fontWeight: 'bold',
//     color: '#2D6936',
//   },

//   communityText: {
//     fontSize: width * 0.045,
//     fontFamily: 'Poppins-Regular',
//     marginTop: height * 0.04,
//     color: '#2D6936',
//     marginLeft: width * 0.36,
//     transform: [{ scaleX: 1.4 }, { scaleY: 1.2 }],
//   },

//   createBtn: {
//     paddingLeft: width * 0.05,
//     marginTop: height * 0.22,
//     marginLeft: width * 0.485,
//     width: width * 0.47,
//     backgroundColor: '#47734D',
//     paddingVertical: height * 0.015,
//     paddingHorizontal: width * 0.08,
//     borderRadius: width * 0.025,
//   },

//   scrollBarContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'absolute',
//     bottom: height * 0.05,
//     left: 0,
//     right: 0,
//   },

//   scrollSegment: {
//     width: width * 0.10,
//     height: height * 0.015,
//     borderRadius: width * 0.02,
//     marginHorizontal: width * 0.015,
//   },

//   activeSegment: {
//     width: width * 0.15,
//     backgroundColor: '#2D6936',
//   },

//   inactiveSegment: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#ccc',
//   },

// });