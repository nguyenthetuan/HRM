import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import Header from '@/components/header';
import { useNavigation } from '@react-navigation/native';

const mockLeaveRequests = [
  {
    id: '1',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    name: 'Nguyễn Văn A',
    position: 'Nhân viên Kế toán',
  },
  {
    id: '2',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    name: 'Trần Thị B',
    position: 'Trưởng phòng Nhân sự',
  },
  {
    id: '3',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    name: 'Lê Văn C',
    position: 'Nhân viên IT',
  },
];

const LeaveList = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.position}>{item.position}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Danh sách xin nghỉ phép"
        onGoBack={() => {
          navigation.goBack();
        }}
      />
      <FlatList
        data={mockLeaveRequests}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default LeaveList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    elevation: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  info: {
    flexDirection: 'column',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  position: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});
