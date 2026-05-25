'use client';

import { Character } from "@/types";
import CharacterCard from "./CharacterCard";

export default function CharacterList ({ characters }: { characters: Character[] }) {
    return (
        <div className="character-list">
            {characters.map((character) => (
                <CharacterCard
                    key={character.id}
                    character={character}
                />
            ))}
        </div>
    )
};
