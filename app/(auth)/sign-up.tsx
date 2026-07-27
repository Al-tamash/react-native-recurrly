import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SignIn = () => {
  return (
    <View>
      <Text>sign-up</Text>
      <Link href='/(auth)/sign-in' className='mt-4 p-4 bg-primary text-white rounded text-lg'>Go to Sign In page</Link>
    </View>
  )
}

export default SignIn