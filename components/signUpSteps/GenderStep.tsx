import { genderStepSchema } from '@/lib/zodSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import z from 'zod';
import FormOption from '../FormOption';

type FormData = z.infer<typeof genderStepSchema>

function GenderStep({state, setState, next} : {state: any, setState: any, next: any}){

  const { control, handleSubmit, formState: {errors} } = useForm<FormData>({
      resolver: zodResolver(genderStepSchema),
      defaultValues: {gender: undefined}
  });

  const handleNext = (data: FormData) => {
    setState(data.gender);
    next();
  }

  return (

    <>
      <View className='h-full gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  Choose your gender
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

          <Controller 
              control={control}
              name="gender"
              render={({field: {onChange, value}}) => (
                <>
                  <View className='flex flex-row gap-[12px] h-[80px]'>
                    <FormOption title='Male' value='male' isSelected={value === 'male'} onPress={() => onChange('male')}  className='flex-1 max-h-[80px]'/>
                    <FormOption title='Female' value='female' isSelected={value === 'female'} onPress={() => onChange('female')}  className='flex-1 max-h-[80px]'/>
                  </View>
                  
                  <FormOption title='Prefer not to say' value={null} isSelected={value === null} onPress={() => onChange(null)} className='flex-1 max-h-[80px]'/>
                </>
              )}
            />

          
      </View> 

      <View className='absolute bottom-0 w-full'>
        {errors.gender && <Text className='text-red-500 font-lato-bold text-center' style={{fontSize: 20}}>You must select an option</Text>}
        <TouchableOpacity onPress={handleSubmit(handleNext)} className={`w-full bg-black py-[12px] rounded-full mt-[8px]`}>
          <Text className='text-white text-center text-xl font-bold'>Next</Text>
        </TouchableOpacity> 
      </View>
        
    </>

  )
}

export default GenderStep