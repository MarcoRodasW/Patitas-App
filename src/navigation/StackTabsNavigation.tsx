import House from 'lucide-react-native/icons/house';
import CalendarDays from 'lucide-react-native/icons/calendar-days';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import MapPin from 'lucide-react-native/icons/map-pin';
import Care from '@/screens/Care';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Agenda from '@/screens/Agenda';
import Vets from '@/screens/Vets';
import HomeStack from './HomeStack';
import { pastel, radius, typography, useColors } from '@/theme';

export type TabsParamList = {
  Home: undefined;
  Agenda: undefined;
  Care: undefined;
  Vets: undefined;
};

const Tabs = createBottomTabNavigator<TabsParamList>();

export default function TabsNavigator() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarHideOnKeyboard: true,
      tabBarStyle: { height: 62 + bottom, paddingBottom: 8 + bottom, paddingTop: 4 },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: typography.labelMd,
      tabBarIcon: ({ focused, color }) => {
        const Icon = { Home: House, Agenda: CalendarDays, Care: HeartPulse, Vets: MapPin }[route.name];
        const ink = focused ? pastel.pink.text : color;
        return (
          <View style={{
            width: 46, height: 26, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center',
            backgroundColor: focused ? pastel.pink.background : 'transparent',
          }}>
            <Icon color={ink} size={17} fill={focused && route.name === 'Home' ? ink : 'none'} />
          </View>
        );
      },
    })}>
      <Tabs.Screen name="Home" component={HomeStack} options={{ title: 'Inicio' }} />
      <Tabs.Screen name="Agenda" component={Agenda} />
      <Tabs.Screen name="Care" component={Care} options={{ title: 'Cuidados' }} />
      <Tabs.Screen name="Vets" component={Vets} options={{ title: 'Veterinarias' }} />
    </Tabs.Navigator>
  );
}
