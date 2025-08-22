import type { RootStackParamList } from '@/navigation/types';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Paths } from '@/navigation/paths';
import { useTheme } from '@/theme';
import { Alert } from 'react-native';
import { Account, Home, TimeKeeping } from '@/screens';
import BottomTabNavigator from './BottomTabNavigator';
import {
  requestLocationPermission,
  requestNotificationPermission,
} from '@/untils/permission/Permission';
import Geolocation from 'react-native-geolocation-service';
import { useEffect } from 'react';
import Employeers from '@/screens/Company/Employeers';
import LeaveList from '@/screens/Company/LeaveList';
import EmployeerDetail from '@/screens/Company/Employeers/EmployeerDetail';
import Setting from '@/screens/Account/Setting';
import MyLeaveList from '@/screens/Company/MyLeaveList';
import CreateHoliday from '@/screens/Company/CreateHoliday';
import messaging from '@react-native-firebase/messaging';

const Stack = createStackNavigator<RootStackParamList>();

function ApplicationNavigator() {
  const { variant } = useTheme();

  const PermissionLoation = () => {
    requestLocationPermission(true, true, (isGranted) => {
      if (isGranted) {
        Geolocation.getCurrentPosition(
          (position) => console.log('position', position),
          (error) => console.log(error),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
        );
      }
    });
  };

  const getFcmToken = async (): Promise<string | null> => {
    try {
      // Kiểm tra quyền thông báo (chỉ cần với iOS)
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (!enabled) {
        console.log('Notification permission not granted');
        return null;
      }

      // Lấy FCM token
      const token = await messaging().getToken();
      console.log('FCM Token:', token);

      return token;
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  };
  useEffect(() => {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('📩 Message in foreground:', remoteMessage);

      // Hiển thị popup
      Alert.alert(
        remoteMessage.notification?.title ?? 'Thông báo',
        remoteMessage.notification?.body ?? '',
      );
    });
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log(
            '📩 Notification caused app to open from quit state:',
            remoteMessage,
          );
        }
      });

    // Khi app đang background và user tap vào notification
    const unsubscribeOpened = messaging().onNotificationOpenedApp(
      (remoteMessage) => {
        console.log(
          '📩 Notification caused app to open from background state:',
          remoteMessage,
        );
      },
    );
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log('📩 Message in background:', remoteMessage);
    });
    return () => {
      unsubscribe();
      unsubscribeOpened();
    };
  }, []);
  useEffect(() => {
    PermissionLoation();
    requestNotificationPermission();
    getFcmToken();
  }, []);

  return (
    <SafeAreaProvider>
      <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
        <Stack.Screen component={BottomTabNavigator} name={Paths.Main} />
        <Stack.Screen component={Home} name={Paths.Home} />
        <Stack.Screen component={TimeKeeping} name={Paths.TimeKeeping} />
        <Stack.Screen component={Account} name={Paths.Account} />
        <Stack.Screen component={Employeers} name={Paths.Employeer} />
        <Stack.Screen component={LeaveList} name={Paths.LeaveList} />
        <Stack.Screen
          component={EmployeerDetail}
          name={Paths.EmployeerDetail}
        />
        <Stack.Screen component={Setting} name={Paths.Setting} />
        <Stack.Screen component={MyLeaveList} name={Paths.MyLeaveList} />
        <Stack.Screen component={CreateHoliday} name={Paths.CreateHoliday} />
      </Stack.Navigator>
    </SafeAreaProvider>
  );
}

export default ApplicationNavigator;
