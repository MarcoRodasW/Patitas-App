import House from 'lucide-react-native/icons/house';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '@/screens/Home';
import { typography, useColors } from '@/theme';

export type TabsParamList = {
  Home: undefined;
};

const Tabs = createBottomTabNavigator<TabsParamList>();

export default function TabsNavigator() {
  const colors = useColors();

  return (
    <Tabs.Navigator screenOptions={{
      headerShown: false,
      tabBarHideOnKeyboard: true,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: typography.labelMd,
    }}>
      <Tabs.Screen
        name="Home"
        component={Home}
        options={{
          title: 'Inicio',
          tabBarIcon: ({ size, color }) => <House size={size} color={color} />,
        }}
      />
    </Tabs.Navigator>
  );
}
