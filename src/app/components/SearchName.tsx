'use client';

export default function SearchName  ({inputName, setInputName, applySearch}: {inputName: string, setInputName: (value: string) => void, applySearch: () => void}) {
    return (
        <div className="search-container">
            <input
                className="search"
                type="text"
                placeholder="Search by name..."
                value={inputName}
                onChange={(e) => {
                    setInputName(e.target.value);
                }}
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        applySearch();
                    }
                }}
            />

            <button
                className="search-button"
                onClick={applySearch}
            >
                Buscar
            </button>
        </div>
    )
};
