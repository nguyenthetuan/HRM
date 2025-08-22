import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useSelector } from 'react-redux';

const Home = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isInWorkArea, setIsInWorkArea] = useState(true);
  const [attendanceStatus, setAttendanceStatus] = useState('out'); // 'in' or 'out'
  const [todayRecords, setTodayRecords] = useState([
    { time: '08:15', type: 'in', location: 'Văn phòng chính' },
  ]);
  const [location, setLocation] = useState('Tầng 5, Tòa nhà ABC, Hà Nội');
  const [isExpanded, setIsExpanded] = useState(false); // Thêm state mới cho nút "Mở rộng"
  const store = useSelector((state: any) => state.counter);
  console.log('store', store);

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     setCurrentTime(new Date());
  //   }, 1000);

  //   return () => clearInterval(timer);
  // }, []);

  const handleCheckIn = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    if (attendanceStatus === 'out') {
      setTodayRecords([
        ...todayRecords,
        { time: timeStr, type: 'in', location: location },
      ]);
      setAttendanceStatus('in');
    } else {
      setTodayRecords([
        ...todayRecords,
        { time: timeStr, type: 'out', location: location },
      ]);
      setAttendanceStatus('out');
    }
  };

  // Hàm xử lý khi nhấn nút "Mở rộng"
  const handleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('vi-VN');
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3B82F6" />

      <View style={styles.gradient}>
        <ScrollView
          contentContainerStyle={styles.gradient}
          style={styles.gradient}
        >
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <View style={styles.userAvatar}>
                <Icon name="user" size={24} color="#3B82F6" />
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.userName}>Nguyễn Văn Nam</Text>
                <Text style={styles.userRole}>Nhân viên IT</Text>
              </View>
            </View>
            <View style={styles.timeInfo}>
              <Text style={styles.currentTime}>{formatTime(currentTime)}</Text>
              <Text style={styles.currentDate}>{formatDate(currentTime)}</Text>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.gpsContainer}>
              <View style={styles.gpsStatus}>
                <Icon
                  name="map-pin"
                  size={24}
                  color={isInWorkArea ? '#059669' : '#DC2626'}
                />
                <View style={styles.gpsInfo}>
                  <Text
                    style={[
                      styles.gpsTitle,
                      { color: isInWorkArea ? '#065F46' : '#991B1B' },
                    ]}
                  >
                    {isInWorkArea
                      ? 'Trong khu vực làm việc'
                      : 'Ngoài khu vực làm việc'}
                  </Text>
                  <Text style={styles.locationText}>{location}</Text>
                </View>
              </View>
            </View>

            {/* Main Check-in Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={handleCheckIn}
                disabled={!isInWorkArea}
                style={[
                  styles.checkInButton,
                  !isInWorkArea && styles.disabledButton,
                ]}
                activeOpacity={0.8}
              >
                <View style={styles.gradientButton}>
                  <Icon
                    name={
                      attendanceStatus === 'out'
                        ? 'check-circle'
                        : 'alert-circle'
                    }
                    size={40}
                    color="white"
                  />
                  <Text style={styles.buttonText}>CHẤM CÔNG</Text>
                  <Text style={styles.buttonSubText}>
                    {attendanceStatus === 'out' ? 'VÀO' : 'RA'}
                  </Text>
                </View>
              </TouchableOpacity>
              {!isInWorkArea && (
                <Text style={styles.warningText}>
                  Bạn cần ở trong khu vực làm việc để chấm công
                </Text>
              )}
            </View>
            <View style={styles.scheduleContainer}>
              <View style={styles.sectionHeader}>
                <Icon name="clock" size={20} color="#3B82F6" />
                <Text style={styles.sectionTitle}>Ca làm việc hôm nay</Text>
              </View>
              <View style={styles.scheduleRow}>
                <View style={styles.scheduleItem}>
                  <Text style={styles.scheduleLabel}>Giờ vào</Text>
                  <Text style={[styles.scheduleValue, { color: '#059669' }]}>
                    08:00
                  </Text>
                </View>
                <View style={styles.scheduleItem}>
                  <Text style={styles.scheduleLabel}>Giờ ra</Text>
                  <Text style={[styles.scheduleValue, { color: '#F59E0B' }]}>
                    17:30
                  </Text>
                </View>
                <View style={styles.scheduleItem}>
                  <Text style={styles.scheduleLabel}>Tổng giờ</Text>
                  <Text style={[styles.scheduleValue, { color: '#3B82F6' }]}>
                    8.5h
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.recordsContainer}>
              <View style={styles.sectionHeader}>
                <Icon name="calendar" size={20} color="#3B82F6" />
                <Text style={styles.sectionTitle}>
                  Lịch sử chấm công hôm nay
                </Text>
                {/* Nút "Mở rộng" */}
                <TouchableOpacity
                  onPress={handleExpand}
                  style={styles.expandButtonSmall}
                >
                  <Text style={styles.expandButtonText}>
                    {isExpanded ? 'Thu nhỏ' : 'Mở rộng'}
                  </Text>
                  <Icon
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#3B82F6"
                  />
                </TouchableOpacity>
              </View>
              {isExpanded && (
                <ScrollView style={styles.recordsListScrollView}>
                  <View style={styles.recordsList}>
                    {todayRecords.map((record, index) => (
                      <View key={index} style={styles.recordItem}>
                        <View style={styles.recordLeft}>
                          <View
                            style={[
                              styles.recordDot,
                              {
                                backgroundColor:
                                  record.type === 'in' ? '#10B981' : '#F59E0B',
                              },
                            ]}
                          />
                          <View style={styles.recordInfo}>
                            <Text style={styles.recordType}>
                              {record.type === 'in'
                                ? 'Chấm công vào'
                                : 'Chấm công ra'}
                            </Text>
                            <Text style={styles.recordLocation}>
                              {record.location}
                            </Text>
                          </View>
                        </View>
                        <Text style={styles.recordTime}>{record.time}</Text>
                      </View>
                    ))}
                    {todayRecords.length === 0 && (
                      <Text style={styles.noRecords}>
                        Chưa có bản ghi nào hôm nay
                      </Text>
                    )}
                  </View>
                </ScrollView> // Close the ScrollView here
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF6FF',
  },
  gradient: {
    flex: 1,
    backgroundColor: '#3B82F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 14,
    justifyContent: 'space-between',
  },
  userInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  userDetails: {},
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  userRole: {
    fontSize: 14,
    color: '#BFDBFE',
    marginTop: 2,
  },
  timeInfo: {},
  currentTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  currentDate: {
    fontSize: 12,
    color: '#BFDBFE',
    marginTop: 2,
  },
  expandButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginLeft: 10,
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
  },
  gpsContainer: {
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    marginVertical: 10,
  },
  gpsStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gpsInfo: {
    marginLeft: 15,
    flex: 1,
  },
  gpsTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  checkInButton: {
    width: 140,
    height: 140,
    borderRadius: 90,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#10B981',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  buttonSubText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  warningText: {
    color: '#DC2626',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
  },
  scheduleContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 10,
  },
  expandButtonSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  expandButtonText: {
    fontSize: 14,
    color: '#3B82F6',
    marginRight: 5,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scheduleItem: {
    alignItems: 'center',
  },
  scheduleLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 5,
  },
  scheduleValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  recordsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 30,
  },
  recordsList: {
    marginTop: 5,
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  recordLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recordDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 15,
  },
  recordInfo: {
    flex: 1,
  },
  recordType: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  recordLocation: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  recordTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  noRecords: {
    textAlign: 'center',
    color: '#6B7280',
    paddingVertical: 20,
    fontSize: 14,
  },
  recordsListScrollView: {
    maxHeight: 200, // Adjust this value as needed
  },
});

export default Home;
