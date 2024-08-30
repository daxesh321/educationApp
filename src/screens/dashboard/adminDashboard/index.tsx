import { COLORS } from "@shared/theme/colors";
import React, { memo, useCallback } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import { getadminDashboardRequest } from "@redux/appState/admin/slice";
import { RootState } from "@redux/configureStore";
import { normalize } from "@utils/ResponsiveDimension";
import AdminList from "@shared/components/adminlistcomponet";
import { SvgIcons } from "@assets/svg/svgIcons";
import localStrings from "@shared/localization";
import { yAxisLabelTextData } from "@utils/mockdata";
import { requestUserLogout } from "@redux/appState/auth/slice";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  useFocusEffect(
    useCallback(() => {
      dispatch(getadminDashboardRequest());
    }, [dispatch])
  );

  const adminData = useSelector(
    (state: RootState) => state?.adminSlice?.adminDashboardData?.result
  );
  
  const momnthData=useSelector((state:RootState)=>state.adminSlice.adminDashboardData.result.courseWiseEnrollment)
  const courseWiseEnrollmentdata = adminData?.inquiriesMonthWise || [];
  const totalCollectionMonthWise = adminData?.totalCollectionMonthWise || [];

  const renderTitle = () => {
    return (
      <View style={styles.renderTitleContainer}>
        <View style={styles.renderTitleSubConatiner}>
          <View style={[styles.descriptionContainer, { backgroundColor: COLORS.PRIMARY_COLOR }]} />
          <Text style={styles.descriptioTxt}>{localStrings.adminDashboard.telephonicInquiry}</Text>
        </View>
        <View style={styles.renderTitleSubConatiner}>
          <View style={[styles.descriptionContainer, { backgroundColor: COLORS.GRAY20 }]} />
          <Text style={styles.descriptioTxt}>{localStrings.adminDashboard.walkInInquiry}</Text>
        </View>
        <View style={styles.renderTitleSubConatiner}>
          <View style={[styles.descriptionContainer, { backgroundColor: COLORS.BLACK }]} />
          <Text style={styles.descriptioTxt}>{localStrings.adminDashboard.enrolments}</Text>
        </View>
      </View>
    );
  };

  const transformData = (data:any) => {
    return data.map((item:any) => {
      const [month, year] = item.month?.split(" ");
      const abbreviatedMonth = month?.substring(0, 3);
      const formattedYear = year?.substring(2);

      let totalCollection = item?.total_collection;
      if (typeof totalCollection === "string" && totalCollection?.endsWith("k")) {
        totalCollection = parseFloat(totalCollection) * 1000;
      } else {
        totalCollection = parseFloat(totalCollection);
      }

      if (isNaN(totalCollection)) {
        totalCollection = 0;
      }

      return {
        value: totalCollection,
        label: `${abbreviatedMonth} ${formattedYear}`,
        frontColor: COLORS.PRIMARY_COLOR,
        gradientColor: COLORS.PRIMARY_COLOR,
      };
    });
  };

  const convertData = (data:any) => {
    const colorMapping = [COLORS.BLACK, COLORS.PRIMARY_COLOR, COLORS.GRAY];

    return data.flatMap((item:any) => {
      const { enrollments_count, month, telephonic_inquiries_count, walkin_inquiries_count } = item;
      const value1 = parseInt(enrollments_count, 10) * 1000 || 0;
      const value2 = parseInt(telephonic_inquiries_count, 10) * 1000 || 0;
      const value3 = parseInt(walkin_inquiries_count, 10) * 1000 || 0;

      const monthLabel = month?.split(" ")[0].slice(0, 3) + " " + month?.split(" ")[1]?.slice(-2);

      return [
        { value: value1, frontColor: colorMapping[0], gradientColor: COLORS.BLACK, spacing: 6, label: monthLabel },
        { value: value2, frontColor: colorMapping[1], gradientColor: COLORS.PRIMARY_COLOR, spacing: 6 },
        { value: value3, frontColor: colorMapping[2], gradientColor: COLORS.GRAY },
      ];
    });
  };

  const renderMonthData = ({ item }: any) => {  
    return (
      <View style={styles.monthlyContainer}>
        <Text style={styles.monthlyCountTxt}>{item?.enrollment_count}</Text>
        <Text style={styles.monthlyTopicTxt}>{item?.course_name}</Text>
      </View>
    );
  };




  return (
    <SafeAreaView style={styles.conatiner}>
       <View style={{padding:10,flexDirection:'row',justifyContent:'space-between',alignItems:'center',width:"100%"}}>
      <Text style={styles.headerTxt}>{localStrings.adminDashboard.dashboard}</Text>
     
			<TouchableOpacity
						onPress={() => dispatch(requestUserLogout())}
						style={styles.logoutContainer}>
						<SvgIcons.LOGOUT_ICON
							height={normalize(22)}
							width={normalize(22)}
						/>
						<Text style={styles.logoutTxt}>{localStrings.stundentProfile.logout}</Text>
					</TouchableOpacity>
			</View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.adminListContainer}>
          <AdminList
            children={<SvgIcons.TELEPHONY_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={65}
            descriptionTxt={localStrings.adminDashboard.telephonicFollowups}
          />
          <AdminList
            children={<SvgIcons.WALKING_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={adminData?.walkinFollowUpsCount}
            descriptionTxt={localStrings.adminDashboard.walkInFollowups}
          />
          <AdminList
            children={<SvgIcons.TOTAL_STUDENT_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={adminData?.totalStudentsCount}
            descriptionTxt={localStrings.adminDashboard.totalStudents}
          />
          <AdminList
            children={<SvgIcons.FEES_DEADLINE_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={adminData?.totalFeesDueCount}
            descriptionTxt={localStrings.adminDashboard.feesDuesInNext3Days}
          />
          <AdminList
            children={<SvgIcons.TOTAL_FEES_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={adminData?.totalFeesDueCount}
            descriptionTxt={localStrings.adminDashboard.totalFeesDue}
          />
          <AdminList
            children={<SvgIcons.FACULTY_ICON height={normalize(28)} width={normalize(28)} />}
            countTxt={adminData?.totalFacultyCount}
            descriptionTxt={localStrings.adminDashboard.totalFaculty}
          />
        </View>

        <Text style={styles.titleTxt}>{localStrings.adminDashboard.collectionOverview}</Text>
        <View style={styles.monthGraphContainer}>
          <BarChart
            yAxisAtTop
            data={transformData(totalCollectionMonthWise)}
            barWidth={3}
            initialSpacing={5}
            spacing={25}
            barBorderRadius={4}
            horizontal
            disableScroll
            yAxisThickness={1}
            xAxisColor={COLORS.BLACK}
            yAxisTextStyle={styles.graphTxt}
            xAxisLabelsVerticalShift={10}
            stepValue={1000}
            maxValue={6000}
            labelWidth={10}
            xAxisLabelTextStyle={styles.graphTxt}
            yAxisLabelTexts={yAxisLabelTextData}
          />
		
        </View>
		<View style={styles.monthContaier}>
		<View style={styles.renderTitleSubConatiner}>
          <View style={[styles.descriptionContainer, { backgroundColor: COLORS.PRIMARY_COLOR }]} />
          <Text style={styles.descriptioTxt}>{localStrings.adminDashboard.monthlyWiseTotalCollection}</Text>
        </View>
		</View>
		
        <View style={styles.collectionContainer}>
          <BarChart
            yAxisAtTop
            data={convertData(courseWiseEnrollmentdata)}
            barWidth={3}
            initialSpacing={10}
            spacing={25}
            barBorderRadius={4}
            horizontal
            disableScroll
            yAxisThickness={1}
            xAxisColor={COLORS.BLACK}
            yAxisTextStyle={styles.yAxisTxt}
            xAxisLabelsVerticalShift={10}
            stepValue={500}
            maxValue={3000}
            noOfSections={12}
            labelWidth={25}
            xAxisLabelTextStyle={styles.yAxisTxt}
            yAxisLabelTexts={["0", "0.5", "1", "1.5", "2", "2.5", "3"]}
          />
        </View>
		<View style={{backgroundColor:COLORS.WHITE}}>
		{renderTitle()}
		</View>
        <View >
          <Text style={styles.titleTxt}>{localStrings.adminDashboard.monthWiseEnrolmentCount}</Text>
          <FlatList
            data={momnthData}
            keyExtractor={(item) => item.month}
            renderItem={renderMonthData}
            numColumns={2}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(AdminDashboard);
