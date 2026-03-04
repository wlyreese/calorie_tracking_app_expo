import { generateWeightRange } from '@/constants/pickerValues';
import { Picker } from '@react-native-picker/picker';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

function GoalWeight({state, setState, next, units, goal, weight} : {state: any, setState: any, next: any, units: string, goal: string, weight: any}) {

    const [error, setError] = useState(null);

    const handleNext = () => {

        if(units === 'imperial'){
            if(state.pounds === undefined || weight.pounds === state.pounds){
                setState('You selected gain');
                return;
            }
        }

        setError(null)
        next();
    }

    useEffect(() => {
        if(goal === 'maintain'){
            next();
            return;
        }
    }, [])

    console.log(state, goal, units)

  return (
    <>
      <View className='h-full gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  What is your goal weight?
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

          

            <View className='h-full flex flex-col gap-[12px]'>
            {    units === 'imperial' ? 

                <Picker
                selectedValue={state.pounds}
                onValueChange={(itemValue, itemIndex) =>
                    setState((prev) => { 
                        return {
                        pounds: itemValue,
                        kilograms: prev.kilograms
                    }})
                }
                itemStyle={{color: 'black'}}>
                    {generateWeightRange(weight.pounds + 1, goal, units).map((value) => {
                        return <Picker.Item label={value.label} value={value.value}/>
                    })}
                </Picker>

                :

                <Picker
                selectedValue={state.kilograms}
                onValueChange={(itemValue, itemIndex) =>
                    setState((prev) => { 
                        return {
                        pounds: prev.pounds,
                        kilograms: itemValue
                    }})
                }
                itemStyle={{color: 'black'}}>
                    {generateWeightRange(weight.kilograms + 1, goal, units).map((value) => {
                        return <Picker.Item label={value.label} value={value.value}/>
                    })}
                </Picker>
            }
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

export default GoalWeight