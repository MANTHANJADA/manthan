import MaskedView from '@react-native-masked-view/masked-view';
import { Image, ImageBackground, Text, View } from "react-native";
import { Avatar } from 'react-native-paper';

export default function HeroCard({ hero }) {
  console.log(hero);
  
  const cardTheme = getHeroCardTheme("cricket", hero?.title);

  return (
    <ImageBackground
      className="rounded-2xl"
      imageStyle={{
        borderRadius: 15,
      }}
      source={cardTheme.background}
      resizeMode="cover"
    >
      <View
        className="rounded-2xl p-4 items-center relative"
        style={{
          height: 490,
          gap: 20,
          position: 'relative'
        }}
      >

        <Image
          source={cardTheme.title} // local image
          style={{
            height: 70,
            width: 150
          }}
          resizeMode="contain"
        />

        <View 
          className='relative'
          style={{ height : 250, }}>

          {/* <Image
            source={require('../../assets/images/maskImg.png')}
            style={{
              height: 230,
              width: 230
            }}
            resizeMode="contain"
          /> */}

          <MaskedView
            style={{ height: 230, width: 230 }}
            maskElement={
              <Image
                source={require('../../assets/images/maskImg.png')}
                style={{ height: 230, width: 230 }}
                resizeMode="contain"
              />
            }
          >
            <Image
              source={{ uri: hero?.profile && hero.profile }}
              style={{ height: 230, width: 230 }}
              resizeMode="cover"
            />
          </MaskedView>

          <View
            style={{
              position : 'absolute',
              bottom : 5,
              left : '50%',
              transform : [{ translateX : -65 }]
            }}
          >
            <Avatar.Image size={50} source={{ uri : hero?.team?.profile }} />
          </View>

        </View>

        <View className="gap-4">

          <View className="items-center">
            <Text className="capitalize text-3xl font-bold text-center color-white" numberOfLines={1}>{hero?.name}</Text>
            <Text className="capitalize color-white" numberOfLines={1}>{hero?.team?.name}</Text>
          </View>

          <View className="flex-row items-center justify-center gap-6">
            {hero?.stats &&
              Object.keys(hero?.stats).map((k) => {
                return (
                  <View className="items-center">
                    <Text className="text-xl color-white font-bold">{hero?.stats[k]}</Text>
                    <Text className="color-white text-xs">{k}</Text>
                  </View>
                )
              })}
          </View>

        </View>

        <View
          className="absolute flex-row justify-between"
          style={{
            height: '70%',
            top: '17%',
            width: '108%',
          }}
        >

          <View className="h-[100%] justify-start">
            <Image
              source={require('../../assets/images/smartscorerTextImg.png')}
              style={{
                height: 130,
                // width: 230
              }}
              resizeMode="contain"
            />
          </View>

          <View className="h-[100%] flex-row items-end">
            <Image
              source={require('../../assets/images/smartscorerTextImg.png')}
              style={{
                height: 130,
                transform: 'rotate(180deg)'
              }}
              resizeMode="contain"
            />
          </View>

        </View>

      </View>
    </ImageBackground>
  )
}

function getHeroCardTheme(sport = "cricket", title = "Best Batsman") {
  if (sport == "cricket") {
    if (title == "Player of The Match") {
      return {
        title: require('../../assets/images/potmTxtImg.png'),
        background: require('../../assets/images/potmBackground.png'),
      };
    }
    if (title == "Best Batsman") {
      return {
        title: require('../../assets/images/bBatTxtImg.png'),
        background: require('../../assets/images/bBatBackground.png'),
      };
    }
    if (title == "Best Bowler") {
      return {
        title: require('../../assets/images/bBowlTxtImg.png'),
        background: require('../../assets/images/bBowBackground.png'),
      };
    }
  }
  return {
    title: "",
    background: "",
  };
}