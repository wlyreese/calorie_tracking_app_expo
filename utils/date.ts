export const checkBirthDate = (date, setState, setError) => {
    const today = new Date()
    const minimumDateOfBirth = new Date(`${today.getFullYear() - 13}-${today.getMonth()}-${today.getDate()}`);

    console.log(minimumDateOfBirth)

    if(minimumDateOfBirth < date){
        setError('You are too young');
        return;
    }else{
        setError(null);
        setState(date);
    }
}