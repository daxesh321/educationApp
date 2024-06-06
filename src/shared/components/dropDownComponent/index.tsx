import localStrings from "@shared/localization";
import React, { FC } from "react";
import { ImageStyle, StyleProp, TextStyle, ViewStyle } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface DropdownItem {
    label: string;
    value: string;
}
interface dropDownComponet{
    dropdownstyle:StyleProp<ViewStyle> | Array<StyleProp<ViewStyle>>;
    placeholderTxtStyle:TextStyle
    selectedTxtStyle:TextStyle
    inputSearchTxtStyle:TextStyle
    dropDownIconStyle:ImageStyle
    data: DropdownItem[];
    onChange: (item: DropdownItem) => void;
    value:string | null;
    placeholder:string
}


const DropDownComponet: FC<dropDownComponet> = ({
    dropdownstyle,
    placeholderTxtStyle,
    selectedTxtStyle,
    inputSearchTxtStyle,
    dropDownIconStyle,
    data,
    onChange,
    value,
    placeholder
}) =>{
    return(
        <Dropdown
        style={dropdownstyle}
        placeholderStyle={placeholderTxtStyle}
        selectedTextStyle={selectedTxtStyle}
        inputSearchStyle={inputSearchTxtStyle}
        iconStyle={dropDownIconStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        searchPlaceholder={localStrings.dropDownComponet.serch}
        value={value}
        onChange={onChange}
      />

    )
}
export default DropDownComponet