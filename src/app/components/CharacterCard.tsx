'use client';

import { Character } from "@/types";
import Link from "next/link";

export default function CharacterCard ({ character }: { character: Character }) {
    return (
        <Link
            className="card"
            href={`/character/${character.id}`}
        >
            <img
                className="card-image"
                src={character.image}
                alt={character.name}
            />

            <div className="card-info">
                <h2>{character.name}</h2>

                <p><b>Status:</b> {character.status}</p>

                <p><b>Gender:</b> {character.gender}</p>
            </div>
        </Link>
    )
};
