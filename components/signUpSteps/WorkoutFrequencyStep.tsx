import { workoutFrequencyStep } from '@/lib/zodSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import z from 'zod';
import FormOption from '../FormOption';

type FormData = z.infer<typeof workoutFrequencyStep>

function WorkoutFrequencyStep({state, setState, next} : {state: any, setState: any, next: any}) {

    const { control, handleSubmit, formState: {errors} } = useForm<FormData>({
        resolver: zodResolver(workoutFrequencyStep),
        defaultValues: {activityLevel: undefined}
    });

    const handleNext = (data: FormData) => {

        setState(data.activityLevel);
        next();

    }

  return (
    <>
      <View className='h-full gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  How often do you workout in a week?
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

        <Controller 
        control={control}
        name="activityLevel"
        render={({field: {onChange, value}}) => (
                <View className='h-full flex flex-col gap-[12px]'>
                    
                    <FormOption title='Very Active' value={'very_active'} subtext='Exercise 6-7 times/week' isSelected={value === 'very_active'} onPress={() => onChange('very_active')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                    <FormOption title='Active' value={'active'} subtext='Exercise 4-5 times/week' isSelected={value === 'active'} onPress={() => onChange('active')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                    <FormOption title='Light' value={'light'} subtext='Exercise 1-3 times/week' isSelected={value === 'light'} onPress={() => onChange('light')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                    <FormOption title='Sedentary' value={'sedentary'} subtext='Little or no exercise' isSelected={value === 'sedentary'} onPress={() => onChange('sedentary')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                    
                </View>
            )}
        />


      </View> 

        <View className='absolute bottom-0 w-full'>
            {errors !== null && <Text className='text-red-500 font-lato-bold text-center' style={{fontSize: 20}}>You must select an option</Text>}
            <TouchableOpacity className={`w-full bg-black py-[12px] rounded-full mt-[8px]`}>
            <Text className='text-white text-center text-xl font-bold' onPress={handleSubmit(handleNext)}>Next</Text>
            </TouchableOpacity> 
        </View>  
    </>
  )
}

export default WorkoutFrequencyStep