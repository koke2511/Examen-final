'use client';

export default function Pagination ({page, totalPages, setPage}: {page: number, totalPages: number, setPage: (value: number) => void}) {

    const getPages = () => {
        const pages = [
            1,
            2,
            3,
            page
        ];

        return pages
            .filter((p) => p >= 1 && p <= totalPages)
            .filter((p, index, array) => array.indexOf(p) === index)
            .sort((a, b) => a - b);
    };

    const previousPage = () => {
        if(page === 1){
            return;
        }

        setPage(page - 1);
    };

    const nextPage = () => {
        if(page === totalPages){
            return;
        }

        setPage(page + 1);
    };

    return (
        <div className="pagination">
            <button
                className="pagination-button"
                onClick={previousPage}
                disabled={page === 1}
            >
                Anterior
            </button>

            {getPages().map((p) => (
                <button
                    key={p}
                    onClick={() => {
                        setPage(p);
                    }}
                >
                    {p}
                </button>
            ))}

            <button
                className="pagination-button"
                onClick={nextPage}
                disabled={page === totalPages}
            >
                Siguiente
            </button>
        </div>
    )
};
