import { StyleSheet, Text, View,ScrollView , FlatList,SectionList,TouchableOpacity} from 'react-native'
import React, { use, useEffect,useState } from 'react'
import UserCard from '../../components/UserCard';

const Homepage = () => {

  const [users, setUsers] = useState([]);


  const foods = [
  {
    title: 'Main dishes',
    data: ['Pizza', 'Burger', 'Risotto'],
  },
  {
    title: 'Sides',
    data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
  },
  {
    title: 'Drinks',
    data: ['Water', 'Coke', 'Beer'],
  },
  {
    title: 'Desserts',
    data: ['Cheese Cake', 'Ice Cream'],
  },
];

  const getUserData = async () => {
    try{
      const response = await fetch ('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setUsers(data);
    }catch(error){
      console.error("Error fetching user data:", error);
    }
  }

  useEffect(() => {
    getUserData();
  },[])

  return (
    <ScrollView className="px-5">


          <Text className="text-3xl text-[#f51170] mb-2 font-semibold mt-10">Categories</Text>
          <ScrollView horizontal className="">
            
             <View className="bg-[#ff82a6] w-[50px] h-[50px] mx-1 rounded-full"></View>
            <View className="bg-[#ff82a6] w-[50px] h-[50px]  mx-1 rounded-full"></View>
            <View className="bg-[#ff82a6] w-[50px] h-[50px]  mx-1 rounded-full"></View>
            <View className="bg-[#ff82a6] w-[50px] h-[50px]  mx-1 rounded-full"></View>
            <View className="bg-[#ff82a6] w-[50px] h-[50px] mx-1 rounded-full"></View>
            <View className="bg-[#ff82a6] w-[50px] h-[50px] mx-1 rounded-full"></View>
          </ScrollView>

          <Text className="text-3xl text-[#f51170] mb-2 font-semibold mt-10">Users</Text>
          <FlatList
          horizontal
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => <UserCard user={item} />}
          />

          <SectionList
          sections={foods}
          contentContainerStyle={{gap: 10}}
          renderItem={({item}) => (
          <TouchableOpacity onPress={()=>{
                    console.log("Card Pressed:", item);
                }}>
                  <View className='bg-[#f582b2] p-3 rounded-lg'>
            <Text className='text-white'>{item}</Text>
          </View>

          </TouchableOpacity>
          
          )}
           renderSectionHeader={({section: {title}}) => (
          <Text className='text-lg text-[#f51170] font-bold mt-4'>{title}</Text>
          )}
          />

         

        </ScrollView>
  )
}

export default Homepage

const styles = StyleSheet.create({})