import React, {Ref} from 'react';
import {
  TextInput,
  KeyboardTypeOptions,
  TextStyle,
  ReturnKeyType,
} from 'react-native';
import styles from '@components/CustomInput/CustomInput.style';

interface CustomInputProps {
  value: string;
  setValue: (value: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  inputStyle?: TextStyle;
  ref?: Ref<TextInput>;
  returnKeyType: ReturnKeyType;
  onSubmitEditing?: () => void;
}

const CustomInput: React.FC<CustomInputProps> = (
  {
    value,
    setValue,
    placeholder,
    secureTextEntry,
    keyboardType,
    inputStyle,
    returnKeyType,
    onSubmitEditing,
  },
  ref,
) => {
  return (
    <TextInput
      style={[styles.container, inputStyle]}
      value={value}
      onChangeText={setValue}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      ref={ref}
      returnKeyType={returnKeyType}
      onSubmitEditing={onSubmitEditing}
    />
  );
};
export default CustomInput;
