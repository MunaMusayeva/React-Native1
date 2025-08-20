import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
const UserCard = ({user}) => {
  const navigation = useNavigation();
  return (
    
    <TouchableOpacity onPress={()=>{
      navigation.navigate('UserDetailsScreen', {user})
    }}>
        <View className="w-[200px] h-[200px] bg-[#f51174] mx-1 justify-center items-center">
            <Text className='text-white'>{user.name}</Text>
            <Text className='text-white'>{user.username}</Text> 
        </View>
    </TouchableOpacity>
   
  )
}

export default UserCard
