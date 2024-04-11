import LocalizedStrings from 'react-native-localization';
import en from '@shared/localization/en.json';
import tr from '@shared/localization/tr.json';

const localStrings = new LocalizedStrings({
  tr,
  en,
});
// ? Set the language manually
localStrings.setLanguage('en');
export default localStrings;
