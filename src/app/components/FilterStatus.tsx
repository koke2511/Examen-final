'use client';

export default function FilterStatus ({status, setStatus, setPage}: {status: string, setStatus: (value: string) => void, setPage: (value: number) => void}) {

    const changeStatus = () => {
        if(status === ""){
            setStatus("Dead");
        } else if(status === "Dead"){
            setStatus("Alive");
        } else if(status === "Alive"){
            setStatus("unknown");
        } else {
            setStatus("");
        }

        setPage(1);
    };

    return (
        <button
            className="filter-button"
            onClick={changeStatus}
        >
            Status: {status === "" ? "All" : status}
        </button>
    )
};

