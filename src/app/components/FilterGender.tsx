'use client';

export default function FilterGender ({gender, setGender, setPage}: {gender: string, setGender: (value: string) => void, setPage: (value: number) => void}) {

    const changeGender = () => {
        if(gender === ""){
            setGender("Female");
        } else if(gender === "Female"){
            setGender("Male");
        } else if(gender === "Male"){
            setGender("Genderless");
        } else if(gender === "Genderless"){
            setGender("unknown");
        } else {
            setGender("");
        }

        setPage(1);
    };

    return (
        <button
            className="filter-button"
            onClick={changeGender}
        >
            Gender: {gender === "" ? "All" : gender}
        </button>
    )
};

