import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
/**
 * ? Local Imports
 */
import createStyles from '@screens/search/SearchScreen.style';

interface SearchScreenProps {}

const SearchScreen: React.FC<SearchScreenProps> = () => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Text>Search</Text>
    </View>
  );
};

export default SearchScreen;
