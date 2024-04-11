import React, { ErrorInfo, ReactNode } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import RNRestart from 'react-native-restart';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ERROR_BOUNDARY_STRINGS } from './strings';
import styles from './styles';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(error: Error): State {

    return {hasError: true};
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.log('componentDidCatch ', error, ' ', errorInfo);
  }
  handleRestart() {
    RNRestart.restart();
  }
  render() {
    if (this.state.hasError) {
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <View style={styles.errorHeaderContainer}>
              <Image
                source={require('./warning.png')}
                style={styles.warningImage}
              />
              <Text style={styles.errorTitle}>
                {ERROR_BOUNDARY_STRINGS.ERROR_HEADER_TITLE}
              </Text>
            </View>
            <View>
              <Text style={styles.footerDescription}>
                {ERROR_BOUNDARY_STRINGS.FOOTER_DESCRIPTION1}
              </Text>
              <Text style={styles.footerDescription}>
                {ERROR_BOUNDARY_STRINGS.FOOTER_DESCRIPTION2}
              </Text>
              <Text style={styles.footerDescription}>
                {ERROR_BOUNDARY_STRINGS.FOOTER_DESCRIPTION3}
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => this.handleRestart()}
                style={styles.retryContainer}>
                <Text style={styles.tryAgainTxt}>
                  {ERROR_BOUNDARY_STRINGS.TRY_AGAIN}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
