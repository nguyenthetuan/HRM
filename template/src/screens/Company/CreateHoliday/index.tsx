import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '@/components/header'; // Nếu bạn đang dùng Header riêng
import { useNavigation } from '@react-navigation/native';

const CreateHoliday = () => {
  const [title, setTitle] = useState('CẢ NGÀY');
  const [content, setContent] = useState('');
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Header
        title="Tạo ngày nghỉ"
        rightButton={
          <TouchableOpacity>
            <Text style={styles.txtSuccess}>Xong</Text>
          </TouchableOpacity>
        }
        onGoBack={() => {
          navigation.goBack();
        }}
      />

      <ScrollView contentContainerStyle={styles.form}>
        {/* Tiêu đề */}
        <View style={styles.row}>
          <Text style={styles.label}>Tiêu đề</Text>
          <View style={styles.rowRight}>
            <Text style={styles.value}>{title}</Text>
            <Icon name="chevron-down-outline" size={20} color="#333" />
          </View>
        </View>

        {/* Họ và tên */}
        <View style={styles.row}>
          <Text style={styles.label}>Họ và tên</Text>
          <Text style={styles.value}>tuan</Text>
        </View>

        {/* Phòng ban */}
        <View style={styles.row}>
          <Text style={styles.label}>Phòng ban</Text>
          <Text style={styles.value}>Nhân viên</Text>
        </View>

        {/* Nội dung */}
        <View style={styles.textAreaContainer}>
          <Text style={styles.label}>Nội dung</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Nội dung..."
            value={content}
            onChangeText={setContent}
            maxLength={255}
            multiline
          />
          <Text style={styles.counter}>{content.length}/255</Text>
        </View>

        {/* Thời gian */}
        <TouchableOpacity style={styles.actionRow}>
          <Icon name="calendar-outline" size={20} color="#333" />
          <Text style={styles.actionText}>Thời gian</Text>
          <Icon name="add-outline" size={20} color="#888" />
        </TouchableOpacity>

        {/* Người xác nhận */}
        <TouchableOpacity style={styles.actionRow}>
          <Icon name="checkmark-circle-outline" size={20} color="#333" />
          <Text style={styles.actionText}>Người xác nhận</Text>
          <Icon name="add-outline" size={20} color="#888" />
        </TouchableOpacity>

        {/* Người theo dõi */}
        <TouchableOpacity style={styles.actionRow}>
          <Icon name="eye-outline" size={20} color="#333" />
          <Text style={styles.actionText}>Người theo dõi</Text>
          <Icon name="add-outline" size={20} color="#888" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  form: {
    padding: 16,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#666',
  },
  textAreaContainer: {
    paddingTop: 16,
  },
  textArea: {
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 8,
    fontSize: 16,
    color: '#333',
    minHeight: 60,
  },
  counter: {
    textAlign: 'right',
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    paddingVertical: 16,
    gap: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  txtSuccess: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default CreateHoliday;
