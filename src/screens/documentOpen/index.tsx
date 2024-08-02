import React, { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pdf from "react-native-pdf";
import RNFS from "react-native-fs";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import styles from "./styles";
import { downloadFile, getMainDocumentDirectoryFS } from "@utils/index";
import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";
import { showSnackbar } from "@shared/components/customSnackBar";

interface RouteParams {
    docName: string;
    pdfUrl: string;
}
interface DocumentOpenProps {
    route: {
        params: RouteParams;
    };
}

const DocumentOpen: React.FC<DocumentOpenProps> = ({ route })=> {
    const { docName, pdfUrl } = route.params;
    
    const source = { uri: pdfUrl, cache: true };
    useEffect(() => {
        const filePath = getMainDocumentDirectoryFS() + `/Accquaint/${pdfUrl?.split('/')?.pop()}`;
        RNFS.unlink(filePath)
            .then(() => {})
            .catch(err => {});
    }, [pdfUrl]);

 

    return (
        <SafeAreaView style={styles.safeAreaContiner}>
            <AppPlaceholderIcon />
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    style={styles.headerIconContainer}
                    onPress={() => NavigatorService.back()}>
                    <SvgIcons.BACK_ICON height={normalize(20)} width={normalize(20)} />
                </TouchableOpacity>
                <Text style={styles.headerTxt} numberOfLines={1}>
                    {docName}
                </Text>
                <TouchableOpacity
                    style={styles.headerIconContainer}
                    onPress={()=>downloadFile(pdfUrl)}>
                    <SvgIcons.DOWLOAD_ICON height={normalize(40)} width={normalize(40)} />
                </TouchableOpacity>
            </View>

            <Pdf
                trustAllCerts={false}
                source={source}
                style={styles.pdfContainer}
            />
        </SafeAreaView>
    );
};

export default DocumentOpen;
