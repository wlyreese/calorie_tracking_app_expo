import { unitsStep } from '@/lib/zodSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import z from 'zod';
import FormOption from '../FormOption';

type FormData = z.infer<typeof unitsStep>

function UnitsStep({state, setState, next} : {state: any, setState: any, next: any}) {

    const { control, handleSubmit, formState: {errors} } = useForm<FormData>({
        resolver: zodResolver(unitsStep),
        defaultValues: {units: undefined}
    });

    const handleNext = (data: FormData) => {

        setState(data.units)
        next();

    }

  return (
    <>
      <View className='h-full gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  What units do you prefer?
              </Text>
              <Text>
                  This is used to keep your dashboard and measurements consistent.
              </Text>
          </View>

            <Controller 
            control={control}
            name="units"
            render={({field: {onChange, value}}) => (
                    <View className='h-full flex flex-col gap-[12px]'>
                        
                        <FormOption title='Metric' value={'metric'} subtext='Kilograms (kg), Centimeters (cm)' isSelected={value === 'metric'} onPress={() => onChange('metric')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>
                        <FormOption title='Imperial' value={'imperial'} subtext='Pounds (lbs), Feet (ft), Inches (in)' isSelected={value === 'imperial'} onPress={() => onChange('imperial')} state={state} setState={setState} className='flex-1 !items-start p-[24px] max-h-[80px]'/>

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

export default UnitsStep