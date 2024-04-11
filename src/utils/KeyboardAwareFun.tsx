import React, { PureComponent } from 'react';
import { ScrollView } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { normalize } from './ResponsiveDimension';

const keyboardAwareFunc = (Component: any) => {
  return class extends PureComponent {
    render = () => (
      <ScrollView
        bounces={false}
        style={{ flexGrow: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}>
        <KeyboardAwareScrollView
          extraScrollHeight={normalize(50)}
          bounces={false}
          nestedScrollEnabled={true}
          style={{ flexGrow: 1, backgroundColor: 'transparent' }}
          keyboardShouldPersistTaps={'never'}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}>
          <Component {...this.props} />
        </KeyboardAwareScrollView>
      </ScrollView>
    );
  };
};

export default keyboardAwareFunc;
