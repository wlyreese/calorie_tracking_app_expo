import RNDateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

function DOBStep({state, setState, next} : {state: any, setState: any, next: any}) {

    const [error, setError] = useState(null);

    const handleNext = () => {

        if(state === undefined){
            setError('You must select an option');
            return;
        }

        setError(null)
        next();

    }

  return (
    <>
      <View className='flex-1 gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  What is your date of birth?
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

            <View className='flex-1 flex flex-col gap-[12px] items-center justify-center'>
                <RNDateTimePicker
                value={state}
                mode="date"
                display="spinner"
                onChange={(event, date) => setState(date)}
                textColor="black"
                maximumDate={new Date()}
                />
            </View>
      </View> 

        <View className='absolute bottom-0 w-full'>
            {error !== null && <Text className='text-red-500 font-lato-bold text-center' style={{fontSize: 20}}>You must select an option</Text>}
            <TouchableOpacity className={`w-full bg-black py-[12px] rounded-full mt-[8px] h-[50px]`}>
            <Text className='text-white text-center text-xl font-bold' onPress={handleNext}>Next</Text>
            </TouchableOpacity> 
        </View>  
    </>
  )
}

export default DOBStep