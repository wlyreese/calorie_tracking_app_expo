import React from 'react';
import { Text, TouchableOpacity } from 'react-native';



function FormOption({title, value, className, state, setState, subtext, isSelected, onPress} : {title: string, value : string | null, className? : string, state: any, setState : any, subtext?: string, isSelected: boolean, onPress: Function}) {

  return (
    <TouchableOpacity onPress={onPress} className={`bg-custom-200 flex items-center justify-center rounded-[16px] ${className} ${isSelected && '!bg-black'}`}>
        <Text className={`font-lato-regular ${isSelected && '!text-white !font-lato-bold'}`} style={{fontSize: 24}}>{title}</Text>
        <Text className={`font-lato-regular ${isSelected && '!text-white !font-lato-bold'} ${subtext === undefined && 'hidden'}`}>{subtext}</Text>
    </TouchableOpacity>
  )
}

export default FormOption