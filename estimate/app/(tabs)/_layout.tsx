import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
  return (
    <NativeTabs minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon sf={{ default: 'house', selected: 'house.fill' }} drawable="ic_menu_compass" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="play">
        <Label>Play</Label>
        <Icon sf={{ default: 'play.circle', selected: 'play.circle.fill' }} drawable="ic_media_play" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <Label>Stats</Label>
        <Icon sf={{ default: 'chart.line.uptrend.xyaxis', selected: 'chart.line.uptrend.xyaxis' }} drawable="ic_menu_sort_by_size" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <Label>Profile</Label>
        <Icon sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }} drawable="ic_menu_myplaces" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
