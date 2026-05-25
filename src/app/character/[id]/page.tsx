'use client';

import { Character } from "@/types";
import { getCharacterById } from "@/lib/characters";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "@/app/components/Loader";
import ErrorMessage from "@/app/components/ErrorMessage";

const CharacterDetail = () => {

  const { id } = useParams();
  const router = useRouter();

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getCharacterById(String(id))
      .then((data) => {
        setCharacter(data);
      })
      .catch((e: AxiosError) => {
        setError(e.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="container">
      <button
        className="back-button"
        onClick={() => {
          router.push("/");
        }}
      >
        Back
      </button>

      {loading && <Loader />}

      {error && <ErrorMessage error={error} />}

      {!loading && !error && character && (
        <div className="detail">
          <img
            className="detail-image"
            src={character.image}
            alt={character.name}
          />

          <div className="detail-info">
            <h1>{character.name}</h1>

            <p>ID: {character.id}</p>

            <p>Gender: {character.gender}</p>

            <p>Status: {character.status}</p>

            <p>Species: {character.species}</p>

            <p>Origin: {character.origin.name}</p>

            <p>Location: {character.location.name}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CharacterDetail;