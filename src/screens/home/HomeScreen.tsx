import React, {useEffect, useMemo} from "react";
import {View, FlatList, Image, Text} from "react-native";
import {useTheme} from "@react-navigation/native";
import Icon from "react-native-vector-icons/FontAwesome";
import {SafeAreaView} from "react-native-safe-area-context";
/**
 * ? Local Imports
 */
import createStyles from "@screens/home/HomeScreen.style";
import CardItem from "@screens/home/components/card-item/CardItem";
/**
 * ? Shared Imports
 */

import {useDispatch, useSelector} from "react-redux";
import localStrings from "@shared/localization";
import {getUserDataAction} from "@redux/appState/user/slice";
import {RootState} from "@redux/configureStore";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {BASE_URL} from "@shared/constant/appConfig";
import CustomButton from "@shared/components/customButton/CustomButton";

// import fonts from "@fonts";

const profileURI =
	// eslint-disable-next-line max-len
	"https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2574&q=80";

interface HomeScreenProps {}

const HomeScreen: React.FC<HomeScreenProps> = () => {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const userData = useSelector((state: RootState) => {
		return state.usersReducer.data;
	});

	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getUserDataAction());
	}, []);

	const handleItemPress = () => {};
	/* -------------------------------------------------------------------------- */
	/*                               Render Methods                               */
	/* -------------------------------------------------------------------------- */

	const MenuButton = () => (
		<View>
			<Icon name="home" size={35} />
		</View>
	);

	const Header = () => (
		<View style={styles.header}>
			{/*
      to check the environment local or staging

      <View>
        <Text>App Name : {DeviceInfo.getApplicationName()}</Text>
        <Text>App Bundle ID : {DeviceInfo.getBundleId()}</Text>
      </View> */}
			<MenuButton />
			<Image
				resizeMode="cover"
				source={{uri: profileURI}}
				style={styles.profilePicImageStyle}
			/>
		</View>
	);

	const List = () => (
		<View style={styles.listContainer}>
			<FlatList
				data={userData}
				renderItem={({item}) => (
					<CardItem data={item} onPress={handleItemPress} />
				)}
			/>
		</View>
	);

	const Welcome = () => (
		<>
			<Text style={{fontSize: 20, fontFamily: FONT_FAMILY.HELVETICA_LIGHT}}>
				{BASE_URL}
			</Text>
			<Text>{localStrings.Dashboard.welcomeBack}</Text>
		</>
	);

	const Content = () => (
		<View style={styles.contentContainer}>
			<Welcome />
			<List />
		</View>
	);

	return (
		<SafeAreaView style={styles.container}>
			<Header />
			<CustomButton title="hello" btnStyle={{width: "50%"}} shadow />
			<Content />
		</SafeAreaView>
	);
};

export default HomeScreen;
