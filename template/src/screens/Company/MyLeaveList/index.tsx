import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@/components/header';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
const mockData = [
  {
    id: '1',
    date: '2025-08-20',
    time: '08:00 - 12:00',
    status: 'approved',
  },
  {
    id: '2',
    date: '2025-08-18',
    time: '13:00 - 17:00',
    status: 'pending',
  },
];

const getStatusText = (status: string) => {
  return status === 'approved' ? 'Đã duyệt' : 'Chưa duyệt';
};

const getStatusColor = (status: string) => {
  return status === 'approved' ? '#4CAF50' : '#FF9800';
};

const MyLeaveList = () => {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: (typeof mockData)[0] }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.label}>Ngày:</Text>
      <Text style={styles.value}>{item.date}</Text>

      <Text style={styles.label}>Giờ:</Text>
      <Text style={styles.value}>{item.time}</Text>

      <Text style={styles.label}>Trạng thái:</Text>
      <Text style={[styles.value, { color: getStatusColor(item.status) }]}>
        {getStatusText(item.status)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Đơn nghỉ phép của tôi"
        rightButton={
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('CreateHoliday');
            }}
          >
            <Ionicons name="add-circle-outline" size={30} color={'#fff'} />
          </TouchableOpacity>
        }
        onGoBack={() => {
          navigation.goBack();
        }}
      />
      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContainer: {
    padding: 16,
  },
  itemContainer: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    fontSize: 14,
    marginBottom: 8,
    color: '#555',
  },
});

export default MyLeaveList;
