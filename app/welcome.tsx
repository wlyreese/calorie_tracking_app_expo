import { Link } from 'expo-router'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

function Welcome() {
  return (
    <SafeAreaView className='flex-1'>
      <View className='flex flex-col w-full h-full p-[16px] gap-[24px]'>

          <View className='h-[70%]'>
            <Image 
              source={require('@/assets/images/calai.png')}
              className='size-5 w-full h-full'
              resizeMode={'stretch'}
            />
          </View>
          
          <View className='h-[30%] flex flex-col gap-[16px] mt-[24px] font-lato'>
            <Text className="text-5xl font-bold text-center font-arvo-regular">
              Everything in one place
            </Text>

            <View className='flex flex-col gap-[16px] items-center justify-center'>
              <Link href={'./signup'} asChild className='mt-[16px]'>
                <TouchableOpacity className='w-full bg-black py-[12px] rounded-full'>
                  <Text className='text-white text-center text-xl font-bold'>Get Started</Text>
                </TouchableOpacity>
              </Link>
              <View className='flex flex-row gap-[8px]'>
                <Text>Already have an account?</Text>
                <Link href='./signin' className='underline'>
                  Sign In
                </Link>
              </View>
            </View>
          </View>
      </View>
    </SafeAreaView>
  )
}

export default Welcome

// style={{ fontFamily: 'Lato_400Regular'}}