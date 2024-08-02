import React, {useEffect} from "react";
import {TouchableOpacity, View} from "react-native";
import styles from "./styles";
import {SafeAreaView} from "react-native-safe-area-context";
import Video from "react-native-video";
import Orientation from "react-native-orientation-locker";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";
import { RouteProp } from "@react-navigation/native";


type TopicVideoProps = {
  route: RouteProp<{ params: { videoUrl: string } }>;
};

const TopicVideo: React.FC<TopicVideoProps> = (props) => {
  const {videoUrl} = props.route.params
  
    useEffect(() => {
        Orientation.unlockAllOrientations();
        return ()=>{
            Orientation.lockToPortrait()
        }  
    }, []);
  
    const handleBack = () => {
      NavigatorService.back();
    };
  
    return (
      <SafeAreaView style={styles.safeAreaContiner}>
        <TouchableOpacity style={styles.backIconContainer} onPress={handleBack}>
          <SvgIcons.BACK_ICON height={normalize(20)} width={normalize(20)} />
        </TouchableOpacity>
  
        <View style={styles.videoContainer}>
          <Video
            source={{uri:videoUrl}}
            style={styles.video}
            resizeMode="contain"
            controls={true}
          />
        </View>
      </SafeAreaView>
    );
  };
export default TopicVideo;
