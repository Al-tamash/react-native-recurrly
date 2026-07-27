import '@/global.css'
import React from 'react';
import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function App() {
  return (
    <View className="flex-1 justify-center items-center bg-background">
      <Text className="text-xl font-bold text-success">My First Expo App</Text>
      <Link href="/onboarding" className="mt-4 p-4  bg-primary text-white rounded text-lg">
        Go to Onboarding
      </Link>
      <Link href="/(auth)/sign-in" className="mt-4 p-4  bg-primary text-white rounded text-lg">
        Go to Sign In page
      </Link>
      <Link href="/(auth)/sign-up" className="mt-4 p-4  bg-primary text-white rounded text-lg">
        Go to Sign Up page
      </Link>
      <Link href='/subscriptions/spotify'>Spotify Subscription</Link>
      <Link href={{pathname:'/subscriptions/[id]',params:{id:'claude'},}}>Claude Max Subscription</Link>
    </View>
  );
}