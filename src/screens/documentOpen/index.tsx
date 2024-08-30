import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pdf from "react-native-pdf";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import styles from "./styles";
import { downloadFile } from "@utils/index";
import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";
import { BASE_URL } from "@shared/constant/appConfig";
import { Buffer } from "buffer";
import { COLORS } from "@shared/theme/colors";

interface RouteParams {
  pdfUrl: string;
  documentName:string;
  shortId:string
}

interface DocumentOpenProps {
  route: {
    params: RouteParams;
  };
}

const DocumentOpen: React.FC<DocumentOpenProps> = ({ route }) => {
  const {shortId,documentName}=route.params
  const pdfUrl = `${BASE_URL}course/module/topic/upload-doc/${shortId}`;
  const [pdfSource, setPdfSource] = useState<{ uri: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPdf = async () => {
      try {
        const response = await fetch(pdfUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch PDF");
        }
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64 = buffer.toString("base64");
        setPdfSource({ uri: `data:application/pdf;base64,${base64}` });
      } catch (error) {
        console.error("Error fetching PDF:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPdf();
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
                    {documentName}
                </Text>
        <TouchableOpacity
          style={styles.headerIconContainer}
          onPress={() => downloadFile(pdfUrl,documentName)}>
          <SvgIcons.DOWLOAD_ICON height={normalize(40)} width={normalize(40)} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={COLORS.PRIMARY_COLOR} />
        </View>
      ) : (
        pdfSource && (
          <Pdf trustAllCerts={false} source={pdfSource} style={styles.pdfContainer} />
        )
      )}
    </SafeAreaView>
  );
};

export default DocumentOpen;
