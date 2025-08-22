import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Account: React.FC = () => {
  const navigation = useNavigation<any>();
  const user = {
    name: 'Nguyễn Văn A',
    avatar: 'https://i.pravatar.cc/150?img=3',
  };

  const handleSettings = () => {
    navigation.navigate('Setting');
  };

  const handleChangeLanguage = () => {
    Alert.alert('Chọn ngôn ngữ');
  };

  const handleLogout = () => {
    Alert.alert('Đăng xuất thành công');
  };

  return (
    <View style={styles.container}>
      {/* Thông tin cá nhân */}
      <View style={styles.profile}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
      </View>

      {/* Các nút chức năng */}
      <TouchableOpacity style={styles.button} onPress={handleSettings}>
        <Icon name="settings" size={22} color="#333" />
        <Text style={styles.buttonText}>Cài đặt</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleChangeLanguage}>
        <Icon name="language" size={22} color="#333" />
        <Text style={styles.buttonText}>Thay đổi ngôn ngữ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { marginTop: 20 }]}
        onPress={handleLogout}
      >
        <Icon name="logout" size={22} color="red" />
        <Text style={[styles.buttonText, { color: 'red' }]}>Đăng xuất</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  profile: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  buttonText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
});

export default Account;
