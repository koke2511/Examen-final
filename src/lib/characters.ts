import { Character, CharacterResponse } from "@/types";
import { api } from "./axios";

export const getCharacters = async (
    page: number,
    status: string,
    gender: string,
    name: string
) => {
    let url = `/character?page=${page}`;

    if(status !== ""){
        url = `${url}&status=${status.toLowerCase()}`;
    }

    if(gender !== ""){
        url = `${url}&gender=${gender.toLowerCase()}`;
    }

    if(name.trim() !== ""){
        url = `${url}&name=${encodeURIComponent(name)}`;
    }

    const response = await api.get<CharacterResponse>(url);
    return response.data;
};

export const getCharacterById = async (id: string) => {
    const response = await api.get<Character>(`/character/${id}`);
    return response.data;
};