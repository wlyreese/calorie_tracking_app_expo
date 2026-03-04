import { createAccountStepSchema } from '@/lib/zodSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as z from 'zod';

type FormData = z.infer<typeof createAccountStepSchema>

function CreateAccountStep({state, setState, next, loading} : {state: any, setState: any, next: any, loading: boolean}) {

    const {setFirstName, setLastName, setEmail, setPassword} = setState;

    const { control, handleSubmit, formState: {errors} } = useForm<FormData>({
        resolver: zodResolver(createAccountStepSchema),
        defaultValues: {firstName: '', lastName: '', email: '', password: '', confirmPassword: ''}
    })

    const handleNext = (data: FormData) => {

        console.log('form submitted', data);

        setFirstName(data.firstName);
        setLastName(data.lastName);
        setEmail(data.email);
        setPassword({
            password: data.password,
            confirmPassword: data.confirmPassword
        });

        next();

    }

  return (
    <>
      <View className='flex-1 gap-[12px] flex flex-col'>

          <View className='flex flex-col gap-[12px]'>
              <Text className='text-5xl font-bold'>
                  Create your free account
              </Text>
              <Text>
                  Complete your free account by answering these last questions.
              </Text>
          </View>

            <View className='flex-1 flex flex-col gap-[12px] justify-start mt-[36px]'>

                
                
                <View className='flex flex-row w-full gap-[12px]'>
                    <Controller 
                        control={control}
                        name={"firstName"}
                        render={({field: {onChange, onBlur, value}}) => (
                            <View className='flex flex-col gap-[8px] flex-1'>
                                <Text className='font-lato-bold' style={{fontSize: 20}}>First Name</Text>
                                <TextInput 
                                    className={`bg-custom-200 rounded-md px-[16px] py-[12px] ${errors.firstName && 'border !border-red-500'}`} 
                                    onBlur={onBlur}
                                    style={{fontSize: 14}}
                                    value={value}
                                    onChangeText={onChange}
                                />
                                {errors.firstName && <Text className='text-red-500'>{errors.firstName.message}</Text>}
                            </View>
                        )}
                    />

                    <Controller 
                        control={control}
                        name={"lastName"}
                        render={({field: {onChange, onBlur, value}}) => (
                            <View className='flex flex-col gap-[8px] flex-1'>
                                <Text className='font-lato-bold' style={{fontSize: 20}}>Last Name</Text>
                                <TextInput 
                                    className={`bg-custom-200 rounded-md px-[16px] py-[12px] ${errors.lastName && 'border !border-red-500'}`} 
                                    onBlur={onBlur}
                                    style={{fontSize: 14}}
                                    value={value}
                                    onChangeText={onChange}
                                />
                                {errors.lastName && <Text className='text-red-500'>{errors.lastName.message}</Text>}
                            </View>
                        )}
                    />
                </View>

                <Controller 
                    control={control}
                    name={"email"}
                    render={({field: {onChange, onBlur, value}}) => (
                        <View className='flex flex-col gap-[8px]'>
                            <Text className='font-lato-bold' style={{fontSize: 20}}>Email</Text>
                            <TextInput 
                                className={`bg-custom-200 rounded-md px-[16px] py-[12px] ${errors.email && 'border !border-red-500'}`} 
                                onBlur={onBlur}
                                style={{fontSize: 14}}
                                value={value}
                                onChangeText={onChange}
                            />
                            {errors.email && <Text className='text-red-500'>{errors.email.message}</Text>}
                        </View>
                    )}
                />

                <Controller 
                    control={control}
                    name={"password"}
                    render={({field: {onChange, onBlur, value}}) => (
                        <View className='flex flex-col gap-[8px]'>
                            <Text className='font-lato-bold' style={{fontSize: 20}}>Password</Text>
                            <TextInput 
                                className={`bg-custom-200 rounded-md px-[16px] py-[12px] ${errors.password && 'border !border-red-500'}`} 
                                onBlur={onBlur}
                                style={{fontSize: 14}}
                                value={value}
                                onChangeText={onChange}
                            />
                            {errors.password && <Text className='text-red-500'>{errors.password.message}</Text>}
                        </View>
                    )}
                />

                <Controller 
                    control={control}
                    name={"confirmPassword"}
                    render={({field: {onChange, onBlur, value}}) => (
                        <View className='flex flex-col gap-[8px]'>
                            <Text className='font-lato-bold' style={{fontSize: 20}}>Confirm Password</Text>
                            <TextInput 
                                className={`bg-custom-200 rounded-md px-[16px] py-[12px] ${errors.confirmPassword && 'border !border-red-500'}`} 
                                onBlur={onBlur}
                                style={{fontSize: 14}}
                                value={value}
                                onChangeText={onChange}
                            />
                            {errors.confirmPassword && <Text className='text-red-500'>{errors.confirmPassword.message}</Text>}
                        </View>
                    )}
                />

            </View>
      </View> 

        <View className='w-full'>
            <TouchableOpacity className={`w-full bg-black py-[12px] rounded-full mt-[8px]`}>
            <Text className='text-white text-center text-xl font-bold' onPress={handleSubmit(handleNext)}>Finish</Text>
            </TouchableOpacity> 
        </View>  
    </>
  )
}

export default CreateAccountStep