import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
/**
 * ? Local Imports
 */
import createStyles from '@screens/profile/ProfileScreen.style';

interface ProfileScreenProps {}

const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Text>Profile</Text>
    </View>
  );
};

export default ProfileScreen;
