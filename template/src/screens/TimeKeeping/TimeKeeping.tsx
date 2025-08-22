import React, { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import DateTimePicker, {
  DateType,
  CalendarDay,
  CalendarComponents,
  useDefaultStyles,
} from 'react-native-ui-datepicker';
import dayjs from 'dayjs';
import Header from '@/components/header';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import { ScrollView } from 'react-native-gesture-handler';
import PopupAction from './Components/PopupAction';

type Status = 'valid' | 'invalid' | 'leave';

// ví dụ dữ liệu chấm công theo ngày
const attendanceByDate: Record<string, Status> = {
  '2025-08-01': 'valid',
  '2025-08-02': 'invalid',
  '2025-08-03': 'leave',
  // ...
};

const DayCell: React.FC<{ day: CalendarDay; selected?: DateType }> = ({
  day,
  selected,
}) => {
  const s = useDefaultStyles();
  const key = dayjs(day.date).format('YYYY-MM-DD');
  const status = attendanceByDate[key];
  const isSelected = selected && dayjs(day.date).isSame(selected, 'day');
  let bg;
  let textColor;

  if (isSelected) {
    bg = '#3b82f6'; // màu xanh dương cho ngày được chọn
    textColor = '#fff';
  } else if (status === 'valid') {
    bg = '#22c55e';
    textColor = '#fff';
  } else if (status === 'invalid') {
    bg = '#ef4444';
    textColor = '#fff';
  } else if (status === 'leave') {
    bg = '#f97316';
    textColor = '#fff';
  }

  return (
    <View
      style={[
        {
          justifyContent: 'center',
          alignItems: 'center',
          padding: 5,
          backgroundColor: bg,
          borderRadius: 5,
        },
      ]}
    >
      <Text style={[{ fontSize: 16 }, textColor ? { color: textColor } : null]}>
        {day.text}
      </Text>
    </View>
  );
};

export default function TimeKeeping() {
  const [date, setDate] = useState<DateType>();
  const refPopAction = useRef(null);
  const components = useMemo<CalendarComponents>(
    () => ({
      Day: (d: CalendarDay) => <DayCell day={d} selected={date} />,
    }),
    [date],
  );

  const styles = useDefaultStyles();
  const [listHistory, setListHistory] = useState([
    { id: '1', checkIn: '2025-08-18 08:00', checkOut: '2025-08-18 17:30' },
    { id: '2', checkIn: '2025-08-17 08:10', checkOut: '2025-08-17 17:40' },
  ]);

  const handleDelete = (id: string) => {
    setListHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const plus = () => {
    refPopAction?.current?.open();
  };
  return (
    <View style={style.container}>
      <Header title="Bảng chấm công" />
      <View style={style.datePicker}>
        <DateTimePicker
          mode="single"
          date={date}
          onChange={({ date }) => setDate(date)}
          components={components}
        />
      </View>
      <View style={style.inforMonth}>
        <View style={style.work}>
          <View style={style.wrapFinger}>
            <View style={style.finger}>
              <MaterialIcons name="fingerprint" size={25} color={'#22c55e'} />
            </View>
            <Text>50</Text>
          </View>
          <Text>Làm việc</Text>
        </View>
        <View style={style.work}>
          <View style={style.wrapFinger}>
            <View style={style.bag}>
              <Feather name="calendar" size={25} color={'red'} />
            </View>
            <Text>50</Text>
          </View>
          <Text>Ngày nghỉ</Text>
        </View>
        <View style={style.work}>
          <View style={style.wrapFinger}>
            <View style={style.bag}>
              <MaterialIcons name="warning-amber" size={25} color={'#f97316'} />
            </View>
            <Text>50</Text>
          </View>
          <Text>Cảnh báo</Text>
        </View>
      </View>
      <View style={style.deatailDay}>
        <View style={style.headerDetail}>
          <Text style={style.txtDetail}>CHI TIẾT NGÀY</Text>
          <TouchableOpacity onPress={plus}>
            <Fontisto name="plus-a" size={20} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        style={style.detailDay}
        contentContainerStyle={style.detailDay}
      >
        {listHistory.map((elm) => (
          <View key={elm.id} style={style.item}>
            <View style={style.info}>
              <Text style={style.label}>Check-in:</Text>
              <Text style={style.value}>{elm.checkIn}</Text>

              <Text style={style.label}>Check-out:</Text>
              <Text style={style.value}>{elm.checkOut}</Text>
            </View>

            <TouchableOpacity onPress={() => {}} style={style.deleteBtn}>
              <MaterialIcons name="delete" size={22} color="#f44336" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <PopupAction ref={refPopAction} />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  calendar: {
    backgroundColor: '#fff',
  },
  headerDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  datePicker: {
    backgroundColor: '#fff',
  },
  deatailDay: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  txtDetail: {
    fontWeight: 'bold',
  },
  finger: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: 'blue',
  },
  wrapFinger: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inforMonth: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    marginTop: 2,
    paddingVertical: 5,
  },
  work: {
    alignItems: 'center',
  },
  bag: {
    padding: 1,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingRight: 10,
    paddingLeft: 16,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  deleteBtn: {
    padding: 6,
  },
  detailDay: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
