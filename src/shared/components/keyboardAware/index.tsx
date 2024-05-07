import { normalize } from "@utils/ResponsiveDimension";
import React, { PureComponent, ComponentType, ReactNode } from "react";
import { ScrollView } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import styles from "./styles";

interface Props {
}

const keyboardAwareFunc = <P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P & Props> => {
  return class extends PureComponent<P & Props> {
    render = () => (
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={"always"}
        style={styles.container}
        contentContainerStyle={styles.container}
        bounces={false}
      >
        <KeyboardAwareScrollView
          extraScrollHeight={normalize(80)}
          bounces={false}
          nestedScrollEnabled={true}
          style={styles.keyboardContainer}
          keyboardShouldPersistTaps={"always"}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <WrappedComponent {...this.props} />
        </KeyboardAwareScrollView>
      </ScrollView>
    );
  };
};

export default keyboardAwareFunc;
