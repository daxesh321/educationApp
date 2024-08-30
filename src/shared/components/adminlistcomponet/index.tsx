import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";
import React, { FC, ReactNode } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

interface AdminListProps {
  isSubTitleVisible?: boolean;
  countTxt: number;
  descriptionTxt: string;
  children: ReactNode;
}

const AdminList: FC<AdminListProps> = ({
  countTxt,
  descriptionTxt,
  children,
}: AdminListProps) => {
  return (
    <View style={styles.detailsMainContainer}>
      <View style={styles.userContainer}>
        <View style={styles.iconContainer}>
          {children}
        </View>
        <View>
          <Text style={styles.countTxt}>{countTxt}</Text>
          <Text style={styles.detailsTxt}>{descriptionTxt}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.leftIconContainer}>
        <SvgIcons.BACK_ICON height={normalize(10)} width={normalize(15)} />
      </TouchableOpacity>
    </View>
  );
};

export default AdminList;
