import { Stack } from 'expo-router';
import React from 'react';

const orgdeshboard = () => {
  return (
    <Stack screenOptions ={{ headerShown: false }}>
        <Stack.Screen name="page" />
        <Stack.Screen name="Page" />
        <Stack.Screen name="editprofile" />
        <Stack.Screen name="Ecosystem" />
        <Stack.Screen name="LookingFor" />
        <Stack.Screen name="pointstable" />
        <Stack.Screen name="stats" />

        <Stack.Screen name="sponser" />
        <Stack.Screen name="deskboard" />
        <Stack.Screen name="new_auction" />

        <Stack.Screen name="join_auction" />
        <Stack.Screen name="editteam" />
        <Stack.Screen name="InsideEditTeam" />
        <Stack.Screen name="addCategory" />

        <Stack.Screen name="sponsored" />
        <Stack.Screen name="editauction" />

        <Stack.Screen name="add_player" />
        <Stack.Screen name="edit_player" />
        <Stack.Screen name="CoinFlip" />
        <Stack.Screen name="complete_auction" />
        <Stack.Screen name="Upcoming_auction" />









        </Stack>
  );
};

export default orgdeshboard;