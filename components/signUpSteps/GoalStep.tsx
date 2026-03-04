import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import FormOption from '../FormOption';

function GoalStep({state, setState, next} : {state: any, setState: any, next: any}) {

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
      <View className='h-full gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  What is your goal?
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

            <View className='h-full flex flex-col gap-[12px]'>
                <FormOption title='Gain Weight' value={'gain'} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                <FormOption title='Maintain Weight' value={'maintain'} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                <FormOption title='Lose Weight' value={'lose'} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
            </View>
      </View> 

        <View className='absolute bottom-0 w-full'>
            {error !== null && <Text className='text-red-500 font-lato-bold text-center' style={{fontSize: 20}}>You must select an option</Text>}
            <TouchableOpacity className={`w-full bg-black py-[12px] rounded-full mt-[8px]`}>
            <Text className='text-white text-center text-xl font-bold' onPress={handleNext}>Next</Text>
            </TouchableOpacity> 
        </View>  
    </>
  )
}

export default GoalStep