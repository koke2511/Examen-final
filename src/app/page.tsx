'use client';

import { Character } from "@/types";
import { getCharacters } from "@/lib/characters";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import CharacterList from "./components/CharacterList";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import FilterStatus from "./components/FilterStatus";
import FilterGender from "./components/FilterGender";
import SearchName from "./components/SearchName";
import Pagination from "./components/Pagination";

export default function Home () {

  const [characters, setCharacters] = useState<Character[]>([]);
  const [status, setStatus] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [inputName, setInputName] = useState<string>("");
  const [nameFilter, setNameFilter] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getCharacters(page, status, gender, nameFilter)
      .then((data) => {
        setCharacters(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch((e: AxiosError) => {
        if(e.response?.status === 404){
          setCharacters([]);
          setTotalPages(1);
          setError("");
        } else {
          setCharacters([]);
          setTotalPages(1);
          setError(e.message);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page, status, gender, nameFilter]);

  const applySearch = () => {
    setNameFilter(inputName);
    setPage(1);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Rick and Morty Characters</h1>
        <p>Listado de personajes con filtros y paginación</p>
      </div>

      <div className="filters">
        <FilterStatus
          status={status}
          setStatus={setStatus}
          setPage={setPage}
        />

        <FilterGender
          gender={gender}
          setGender={setGender}
          setPage={setPage}
        />

        <SearchName
          inputName={inputName}
          setInputName={setInputName}
          applySearch={applySearch}
        />
      </div>

      {loading && <Loader />}

      {error && <ErrorMessage error={error} />}

      {!loading && !error && characters.length === 0 && (
        <p className="message">No characters found</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterList characters={characters} />

          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </>
      )}
    </div>
  );
};

