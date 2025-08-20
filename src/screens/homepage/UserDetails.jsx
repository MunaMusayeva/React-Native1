import { View, Text } from 'react-native'
import React from 'react'

const UserDetails = ({route}) => {
  const { user } = route.params;
  return (
    <View className='flex-1 justify-center items-center gap-2'>
      <Text className='font-medium text-2xl'>{user.name}</Text>
      <Text>{user.email}</Text>
      <Text>{user.phone}</Text>


    </View>
  )
}

export default UserDetails