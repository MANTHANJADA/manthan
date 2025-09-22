import { Ionicons } from '@expo/vector-icons'; // import icon library
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
    return (
        <Tabs>

            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" color={color} size={size} />
                    ),
                }}
            />

            <Tabs.Screen
                name="matches"
                options={{
                    title: 'Matches',
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" color={color} size={size} />
                    ),
                }}
            />

        </Tabs>
    );
}
