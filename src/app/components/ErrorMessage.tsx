'use client'


export default function ErrorMessage ({error} : {error: string}) {
    return(
        <p>{error}</p>
    );
};