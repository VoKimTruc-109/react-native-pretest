
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button
} from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('Chưa lưu nội dung');

  // Hàm Lưu
  const handleSave = () => {
    const content = inputText.trim();

    if (content === '') {
      return;
    }

    setSavedText('Nội dung đã lưu: ' + content);
  };

  // Hàm Xóa
  const handleClear = () => {
    setInputText('');
    setSavedText('Chưa lưu nội dung');
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 25,
        gap: 20,
      }}
    >
      <Text style={{ fontSize: 24, textAlign: 'center', fontWeight: 'bold' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        value={inputText}
        onChangeText={setInputText}
        placeholder="Nhập nội dung tại đây..."
        multiline
        style={{
          borderWidth: 1,
          borderColor: 'gray',
          padding: 12,
          minHeight: 80,
          textAlignVertical: 'top',
        }}
      />

      <View style={{ gap: 10 }}>
        <Button title="Lưu" onPress={handleSave} />
        <Button title="Xóa" onPress={handleClear} />
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: 'gray',
          padding: 15,
          minHeight: 70,
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>
          Kết quả:
        </Text>

        <Text>{savedText}</Text>
      </View>
    </View>
  );
}
