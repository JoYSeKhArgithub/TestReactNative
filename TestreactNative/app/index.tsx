import React from "react";
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
  
} from "react-native-reanimated";

export default function Index() {

  const ArrayItem = ({ item }: { item: number }) => {
    const translateX = useSharedValue(0);
    const SWIPE_THRESHOLD = 50;

    // Handle swipe gesture
    const panGesture = Gesture.Pan()
      .onUpdate((e) => {
        translateX.value = e.translationX;
      })
      .onEnd(() => {
        if (translateX.value > SWIPE_THRESHOLD) {
          // Swiped right (like reply)
          runOnJS(alert)(`Reply to item ${item}`);
        } else if (translateX.value < -SWIPE_THRESHOLD) {
          // Swiped left (like delete)
          runOnJS(alert)(`Delete item ${item}`);
        }
        translateX.value = withSpring(0);
      });

    // Animated Style
    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.itemContainer, animatedStyle, {
          marginLeft: item % 2 !== 0 ? 122 : 0,
          marginRight: item % 2 === 0 ? 122 : 0,
        }]}>
          <TouchableOpacity
            onPress={() => alert('This is Only Press')}
            onLongPress={() => alert('This is item no: ' + (item - 1))}
          >
            <View style={styles.itemBox}>
              <Text style={styles.itemText}>{item}</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </GestureDetector>
    );
  };

  const data = Array.from({ length: 1000 }, (_, i) => i + 1);

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.toString()}
      contentContainerStyle={{ padding: 40, gap: 39 }}
      renderItem={({ item }) => <ArrayItem item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    overflow: "hidden",
  },
  itemBox: {
    padding: 30,
  },
  itemText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
