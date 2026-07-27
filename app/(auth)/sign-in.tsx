import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SignIn = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href='/(auth)/sign-up' className='mt-4 p-4 bg-primary text-white rounded text-lg'>Go to Sign up page</Link>
    </View>
  )
}

export default SignIn