import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

function SignUpQuestion({question, setState, step, skip, error} : {question: any, setState: any, step: number, skip? : boolean, error: string}) {
    const [isDisabled, setIsDisabled] = useState(false);
    const {title, description, render, state} = question
    const formSteps = 4;

    if(skip){
        setState((prev) => prev + 1);
        return;
    }

    useEffect(() => {

        if(state === undefined){
            setIsDisabled(true);
            return;
        }

        setIsDisabled(false)

    }, [state])

    useEffect(() => {

        if(error !== null){
            setIsDisabled(true);
        }

    }, [error])

  return (
    <View className='flex flex-col h-full flex-1 gap-[32px]'>

        <View className='flex flex-col gap-[12px]'>
            <Text className='text-5xl font-bold'>
                {title}
            </Text>
            <Text>
                {description}
            </Text>
        </View>

        <View className='flex-1'>
            {render}
        </View>

        <View>
            {error && <Text className='font-lato-bold text-lg text-red-500 text-center'>{error}</Text>}
            <View className='w-full h-[6px] rounded-full relative bg-custom-200'>
                <View className='rounded-full h-[6px] absolute left-0 bg-black' style={{width: `${(step / formSteps) * 100}%`}}>

                </View>
            </View>
            <TouchableOpacity className={`w-full bg-black py-[12px] rounded-full mt-[8px] ${isDisabled && 'bg-custom-200'}`} onPress={() => {
                    if(!isDisabled){
                        setState((prev) => prev + 1)
                    }
                }}>
                <Text className='text-white text-center text-xl font-bold'>Next</Text>
            </TouchableOpacity>
        </View>

        

    </View>
  )
}

export default SignUpQuestion