import CreateAccountStep from '@/components/signUpSteps/CreateAccountStep'
import DOBStep from '@/components/signUpSteps/DOBStep'
import GenderStep from '@/components/signUpSteps/GenderStep'
import GoalStep from '@/components/signUpSteps/GoalStep'
import GoalWeight from '@/components/signUpSteps/GoalWeight'
import HeightWeightStep from '@/components/signUpSteps/HeightWeightStep'
import UnitsStep from '@/components/signUpSteps/UnitsStep'
import WorkoutFrequencyStep from '@/components/signUpSteps/WorkoutFrequencyStep'
import { supabase } from '@/lib/supabase'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

function signupPage() {
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(0);
    const [gender, setGender] = useState(undefined);
    const [activityLevel, setActivityLevel] = useState(undefined);
    const [units, setUnits] = useState(undefined);
    const [height, setHeight] = useState({
        feet: 3,
        inches: 1, 
        centimeters: 55
    });
    const [weight, setWeight] = useState({
        kilograms: 40,
        pounds: 70
    });
    const [goal, setGoal] = useState(undefined);
    const [goalWeight, setGoalWeight] = useState({
        kilograms: undefined,
        pounds: undefined
    });
    const [date, setDate] = useState(new Date());
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState({
        password: '',
        confirmPassword: ''
    })

    const nextStep = () => setStep((prev) => prev + 1);

    const handleGoBack = () => {

        if(goal === 'maintain'){

            if(step === 6){
                setStep(4);
                return;
            }

        }

        if(step === 0){
            router.push('./welcome')
        }else{
            setStep((prev) => prev - 1);
        }
    }

    const handleSubmit = async (setErrorState) => {
        console.log(
            `
            Form Submitted.... Processing
            First name: ${firstName}\n
            Last name: ${lastName}\n
            Email: ${email}\n
            Password: ${password.password}\n
            Confirm Password: ${password.confirmPassword}\n
            Gender: ${gender}\n
            Activity Level: ${activityLevel}\n
            Units: ${units}\n
            Height: ${units === 'imperial' ? `${height.feet} ft ${height.inches} in` : `${height.centimeters} cm`}\n
            Weight: ${units === 'imperial' ? `${weight.pounds} lbs` : `${weight.kilograms} kg`}\n
            Goal: ${goal}\n
            Goal Weight: ${units === 'imperial' ? `${goalWeight.pounds} lbs` : `${goalWeight.kilograms} kg`}\n
            DOB: ${date}\n
            `
        );

        async function signUpWithEmail(){
            setLoading(true);
            setErrorState(false);

            try{
                const {data: {session}, error} = await supabase.auth.signUp({
                    email: email,
                    password: password
                });

                if(error){
                    setErrorState(error);
                    setLoading(false)
                    console.log('There was an issue with signUpWithEmail', error);
                    return null;
                }

                setLoading(false);
                return session
            }catch(err){
                setLoading(false);
                setErrorState(error);
                console.log('An unexpected error occured.', err);
                return null
            }
        };

        const res = await signUpWithEmail();
        const userId = res?.user.id;
    }

    const steps = [
        <GenderStep state={gender} setState={setGender} next={nextStep}/>,
        <WorkoutFrequencyStep state={activityLevel} setState={setActivityLevel} next={nextStep}/>,
        <UnitsStep state={units} setState={setUnits} next={nextStep}/>,
        <HeightWeightStep heightStates={{height, setHeight}} weightStates={{weight, setWeight}} setState={setUnits} next={nextStep} units={units}/>,
        <GoalStep state={goal} setState={setGoal} next={nextStep}/>,
        <GoalWeight state={goalWeight} setState={setGoalWeight} next={nextStep} units={units} goal={goal} weight={weight}/>,
        <DOBStep state={date} setState={setDate} next={nextStep}/>,
        <CreateAccountStep state={{firstName, lastName, email, password}} setState={{setFirstName, setLastName, setEmail, setPassword}} next={handleSubmit} loading={loading}/>
    ]


  return (
    <SafeAreaView className='relative px-[24px] pt-[12px] flex flex-col gap-[24px] flex-1'>
        <TouchableOpacity onPress={handleGoBack}>
            <Image 
                source={require('@/assets/icons/arrow-left.png')}
            />
        </TouchableOpacity>

        <View className='flex-1 flex flex-col'>
            {steps[step]}
        </View>

    </SafeAreaView>
  )
}

export default signupPage