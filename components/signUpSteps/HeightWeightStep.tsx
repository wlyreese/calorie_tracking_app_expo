import { imperialFeetPickerValues, imperialInchPickerValues, imperialWeightPickerValues, metricHeightPickerValues, metricWeightPickerValues } from '@/constants/pickerValues';
import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

function HeightWeightStep({heightStates, weightStates, setState, next, units} : {height: any, weight: any, setState: any, next: any, units: string}) {

    const [error, setError] = useState(null);

    const {height, setHeight} = heightStates;
    const {weight, setWeight} = weightStates;


    const handleNext = () => {

        if(height === undefined || weight === undefined){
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
                  Height and Weight?
              </Text>
              <Text>
                  This is used to determine your calorie and macro goals.
              </Text>
          </View>

            <View className='flex-1 flex flex-col gap-[12px] justify-start pb-[32px] justify-center'>

                { units === 'imperial' ?
                
                    <View className='flex flex-row w-full'>
                        <View className='flex-1 flex flex-col'>
                            <Text className='text-center font-lato-bold' style={{fontSize: 32}}>Height</Text>
                            <View className='flex flex-row'>
                                <View className='flex-1'>
                                    <Picker
                                    selectedValue={height.feet}
                                    onValueChange={(itemValue, itemIndex) =>
                                        setHeight((prev) => { 
                                            return {
                                            feet: itemValue,
                                            inches: prev.inches,
                                            centimeters: prev.centimeters
                                        }})
                                    }
                                    itemStyle={{color: 'black'}}>
                                        {imperialFeetPickerValues.map((value) => {
                                            return <Picker.Item label={value.label} value={value.value}/>
                                        })}
                                    </Picker>
                                </View>

                                <View className='flex-1'>
                                    <Picker
                                    selectedValue={height.inches}
                                    onValueChange={(itemValue, itemIndex) =>
                                        setHeight((prev) => { 
                                            return {
                                            feet: prev.feet,
                                            inches: itemValue,
                                            centimeters: prev.centimeters
                                        }})
                                    }
                                    itemStyle={{color: 'black'}}>
                                        {imperialInchPickerValues.map((value) => {
                                            return <Picker.Item label={value.label} value={value.value}/>
                                        })}
                                    </Picker>
                                </View>
                            </View>
                        </View>
                        

                        <View className='flex-1'>
                            <Text className='text-center font-lato-bold' style={{fontSize: 32}}>Weight</Text>
                            <Picker
                            selectedValue={weight.pounds}
                            onValueChange={(itemValue, itemIndex) =>
                                setWeight((prev) => { 
                                    return {
                                    kilograms: prev.kilograms,
                                    pounds: itemValue
                                }})
                            }
                            itemStyle={{color: 'black'}}>
                                {imperialWeightPickerValues.map((value) => {
                                    return <Picker.Item label={value.label} value={value.value}/>
                                })}
                            </Picker>
                        </View>
                    </View>

                    :

                    <View className='flex-1 flex flex-row items-center'>
                        
                        <View className='flex-1 flex flex-col'>
                            <Text className='text-center font-lato-bold' style={{fontSize: 32}}>Height</Text>
                            <Picker
                            selectedValue={height.centimeters}
                            onValueChange={(itemValue, itemIndex) =>
                                setHeight((prev) => { 
                                    return {
                                    feet: prev.feet,
                                    inches: prev.inches,
                                    centimeters: itemValue
                                }})
                            }
                            itemStyle={{color: 'black'}}>

                                
                                {metricHeightPickerValues.map((value) => {
                                    return <Picker.Item label={value.label} value={value.value}/>
                                })}
                            </Picker>
                        </View>

                        <View className='flex-1 flex flex-col'>
                            <Text className='text-center font-lato-bold' style={{fontSize: 32}}>Weight</Text>
                            <Picker
                            selectedValue={weight.kilograms}
                            onValueChange={(itemValue, itemIndex) =>
                                setWeight((prev) => { 
                                    return {
                                    kilograms: itemValue,
                                    pounds: prev.pounds
                                }})
                            }
                            itemStyle={{color: 'black'}}>

                                
                                {metricWeightPickerValues.map((value) => {
                                    return <Picker.Item label={value.label} value={value.value}/>
                                })}
                            </Picker>
                        </View>
                        
                    </View>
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

export default HeightWeightStep