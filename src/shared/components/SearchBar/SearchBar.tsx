import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from '@components/SearchBar/SearchBar.style';
import { palette } from '@shared/theme/themes';

interface SearchBarProps {
  placeholder: string;
  onChangeText: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder, onChangeText }) => {
  return (
    <View style={styles.container}>
      <Icon name="search-outline" size={20} style={styles.searchIcon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={palette.placeholder}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default SearchBar;
