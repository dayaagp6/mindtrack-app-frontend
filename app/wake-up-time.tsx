
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import SunIcon from '@/assets/images/sun.svg';

import React, { useRef, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const PICKER_ITEM_HEIGHT = 50;

interface TimePickerProps {
  selectedHour: number;
  selectedMinute: number;
  selectedPeriod: 'AM' | 'PM';
  onHourChange: (hour: number) => void;
  onMinuteChange: (minute: number) => void;
  onPeriodChange: (period: 'AM' | 'PM') => void;
}

function TimePicker({
  selectedHour,
  selectedMinute,
  selectedPeriod,
  onHourChange,
  onMinuteChange,
  onPeriodChange,
}: TimePickerProps) {
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);
  const periods: ('AM' | 'PM')[] = ['AM', 'PM'];

  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  const periodScrollRef = useRef<ScrollView>(null);

  const scrollToIndex = (
    scrollView: ScrollView | null,
    index: number,
    itemHeight: number
  ) => {
    if (scrollView) {
      scrollView.scrollTo({
        y: index * itemHeight,
        animated: true,
      });
    }
  };

  React.useEffect(() => {
    const hourIndex = hours.indexOf(selectedHour);
    const minuteIndex = minutes.indexOf(selectedMinute);
    const periodIndex = periods.indexOf(selectedPeriod);

    setTimeout(() => {
      scrollToIndex(hourScrollRef.current, hourIndex, PICKER_ITEM_HEIGHT);
      scrollToIndex(minuteScrollRef.current, minuteIndex, PICKER_ITEM_HEIGHT);
      scrollToIndex(periodScrollRef.current, periodIndex, PICKER_ITEM_HEIGHT);
    }, 100);
  }, []);

  const handleHourScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / PICKER_ITEM_HEIGHT);
    const newHour = hours[index];
    if (newHour && newHour !== selectedHour) {
      onHourChange(newHour);
    }
  };

  const handleMinuteScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / PICKER_ITEM_HEIGHT);
    const newMinute = minutes[index];
    if (newMinute !== undefined && newMinute !== selectedMinute) {
      onMinuteChange(newMinute);
    }
  };

  const handlePeriodScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / PICKER_ITEM_HEIGHT);
    const newPeriod = periods[index];
    if (newPeriod && newPeriod !== selectedPeriod) {
      onPeriodChange(newPeriod);
    }
  };

  const renderPickerItem = (
    value: string | number,
    isSelected: boolean
  ) => (
    <View
      style={[
        styles.pickerItem,
        isSelected && styles.pickerItemSelected,
      ]}
    >
      <Text
        style={[
          styles.pickerItemText,
          isSelected && styles.pickerItemTextSelected,
        ]}
      >
        {String(value).padStart(2, '0')}
      </Text>
    </View>
  );

  return (
    <View style={styles.pickerContainer}>
      <View style={styles.pickerColumn}>
        <ScrollView
          ref={hourScrollRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={PICKER_ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={handleHourScroll}
          contentContainerStyle={styles.pickerContent}
        >
          {hours.map((hour) => (
            <TouchableOpacity
              key={hour}
              onPress={() => {
                const index = hours.indexOf(hour);
                scrollToIndex(hourScrollRef.current, index, PICKER_ITEM_HEIGHT);
                onHourChange(hour);
              }}
            >
              {renderPickerItem(hour, hour === selectedHour)}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.pickerColumn}>
        <ScrollView
          ref={minuteScrollRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={PICKER_ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={handleMinuteScroll}
          contentContainerStyle={styles.pickerContent}
        >
          {minutes.map((minute) => (
            <TouchableOpacity
              key={minute}
              onPress={() => {
                const index = minutes.indexOf(minute);
                scrollToIndex(
                  minuteScrollRef.current,
                  index,
                  PICKER_ITEM_HEIGHT
                );
                onMinuteChange(minute);
              }}
            >
              {renderPickerItem(minute, minute === selectedMinute)}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.pickerColumn}>
        <ScrollView
          ref={periodScrollRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={PICKER_ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={handlePeriodScroll}
          contentContainerStyle={styles.pickerContent}
        >
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              onPress={() => {
                const index = periods.indexOf(period);
                scrollToIndex(
                  periodScrollRef.current,
                  index,
                  PICKER_ITEM_HEIGHT
                );
                onPeriodChange(period);
              }}
            >
              <View
                style={[
                  styles.pickerItem,
                  period === selectedPeriod && styles.pickerItemSelected,
                ]}
              >
                <Text
                  style={[
                    styles.pickerItemText,
                    period === selectedPeriod && styles.pickerItemTextSelected,
                  ]}
                >
                  {period}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

export default function WakeUpTimeScreen() {
  const router = useRouter();
  const [selectedHour, setSelectedHour] = useState(11);
  const [selectedMinute, setSelectedMinute] = useState(30);
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>('AM');

  const handleRegister = () => {
    // Para ver la hora 
    console.log(
      `Wake up time: ${selectedHour}:${String(selectedMinute).padStart(2, '0')} ${selectedPeriod}`
    );
    router.push('/sleep-time' as any);
  };

  return (
    
    <LinearGradient
      colors={['#8E97FD', '#A6ADFB']}
      style={styles.container}
    >
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.question}>A que hora sueles despertar?</Text>
      </View>

      {/* Illustration - Sun */}
      <View style={styles.illustrationContainer}>
        <View style={styles.sunContainer}>
          <View style={styles.sun}>
            <SunIcon width={300} height={300} />
          </View>
        </View>
      </View>


      {/* Time Picker */}
      <View style={styles.timePickerWrapper}>
        <View style={styles.pickerOverlay} />
        <TimePicker
          selectedHour={selectedHour}
          selectedMinute={selectedMinute}
          selectedPeriod={selectedPeriod}
          onHourChange={setSelectedHour}
          onMinuteChange={setSelectedMinute}
          onPeriodChange={setSelectedPeriod}
        />

        <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegister}
          activeOpacity={0.8}
        >
        <Text style={styles.registerButtonText}>REGISTRAR</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Register Button */}

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  questionContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    alignItems: 'center',
  },
  question: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  illustrationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minHeight: 200,
  },
  sunContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sun: {

  },
  timePickerWrapper: {    
    height: 350,
    backgroundColor: "#3E4ACA",
    paddingHorizontal: 20,
    paddingBottom: 20,
    justifyContent: "space-between",  // ⬅⬅⬅ CLAVE
    alignItems: "center",
  },
  pickerOverlay: {
    position: 'absolute',
    top: 75,
    left: 0,
    right: 0,
    height: PICKER_ITEM_HEIGHT,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    zIndex: 1,
    marginHorizontal: 20,
  },
  pickerContainer: {
    flexDirection: 'row',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    zIndex: 2,
  },
  pickerColumn: {
    flex: 1,
    height: 200,
    marginHorizontal: 10,
  },
  pickerContent: {
    paddingVertical: 75,
  },
  pickerItem: {
    height: PICKER_ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerItemSelected: {
    backgroundColor: 'transparent',
  },
  pickerItemText: {
    fontSize: 24,
    color: '#FFFFFF',
    opacity: 0.4,
    fontWeight: '500',
  },
  pickerItemTextSelected: {
    fontSize: 30,
    fontWeight: 'bold',
    opacity: 1,
    color: '#FFFFFF',
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 20,
  },
  registerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 62,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 0,
  },
  registerButtonText: {
    color: '#3F414E',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

