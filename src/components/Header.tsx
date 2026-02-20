import { ThemeIcon, Input, CloseButton, NativeSelect, MultiSelect, Divider } from "@mantine/core";
import { IconArrowDown, IconArrowUp } from "@tabler/icons-react";
import { IconHeart } from "@tabler/icons-react";
import { useState, useEffect } from 'react'
import type { Episode, CharacterFilters, CharacterGender, CharacterStatus } from "../types/index.ts";
import "./Header.css";

function Header({allEpisodesData, favOpen, favCount, updateFilters, openFavorites}: {allEpisodesData: Episode[] | [], favOpen: boolean, favCount: number, updateFilters: (filters: CharacterFilters) => void, openFavorites: () => void}) {

    const [value, setValue] = useState("");
    const [species, setSpecies] = useState<string | undefined>(undefined);
    const [gender, setGender] = useState<CharacterGender | string | undefined>(undefined);
    const [personStatus, setPersonStatus] = useState<CharacterStatus | string | undefined>(undefined);
    const [episodes, setEpisodes] = useState<string[]>([]);
    const [openFeature, setOpenFeature] = useState(false);
    const iconStyleBase = { color: "#8b98b3ff", colorActive: "#c6050bff" };

    useEffect(() => {
        
            const nextFilters: CharacterFilters = {
                name: value,
                species: species,
                gender: gender,
                status: personStatus,
                episodes: episodes.length > 0 ? episodes : undefined,
            };

            updateFilters(nextFilters);
    }, [value, species, gender, personStatus, episodes]);

    const computeActiveIcon = (of: boolean) => {
        if (of) {
            return <IconArrowUp />;
        }
        return <IconArrowDown />;
    }

  return (
    <div className="headerWrapper">
        <section className="headerContent">
            <div className="inputWrapper">
                <label htmlFor="search-input">Rick and Morty Explorer</label>
                <Input
                    id="search-input"
                    placeholder="Search"
                    value={value}
                    onChange={(event) => setValue(event.currentTarget.value)}
                    rightSectionPointerEvents="all"
                    disabled={favOpen}
                    rightSection={
                        <CloseButton
                            aria-label="Clear input"
                            onClick={() => setValue('')}
                        />
                    }
                />
            </div>
            <ThemeIcon
                title="Filter"
                className="iconArrowDown"
                size="md"
                onClick={() => setOpenFeature(!openFeature)}
                color={iconStyleBase.color}
            >
                {computeActiveIcon(openFeature)}
            </ThemeIcon>
            <ThemeIcon
                title="Favorites"
                className="iconArrowDown"
                size="md"
                color={favOpen ? iconStyleBase.colorActive : iconStyleBase.color}
                onClick={() => openFavorites()}
            >
                <IconHeart />
                {favCount}
            </ThemeIcon>
        </section>
        <section className={`${openFeature ? 'headerFeature' : 'hidden'}`}>
            <Divider my="sm" />
            <div className="flexRow">
                <div className="inputWrapper">
                    <label htmlFor="status-select">Status</label>
                    <NativeSelect
                        id="status-select"
                        value={personStatus}
                        onChange={(event) => setPersonStatus(event.currentTarget.value)}
                        data={['All', 'Alive', 'Dead', 'Unknown']}
                    />
                </div>
                <div className="inputWrapper">
                    <label htmlFor="gender-select">Gender</label>
                    <NativeSelect
                        id="gender-select"
                        value={gender}
                        onChange={(event) => setGender(event.currentTarget.value)}
                        data={['All', 'Female', 'Male', 'Genderless', 'Unknown']}
                    />
                </div>
            </div>
            <div className="inputWrapper">
                <label htmlFor="species-input">Species</label>
                <Input
                    id="species-input"
                    placeholder="Species (e.g., 'Human', 'Alien')"
                    value={species}
                    onChange={(event) => setSpecies(event.currentTarget.value)}
                    rightSectionPointerEvents="all"
                    rightSection={
                        <CloseButton
                            aria-label="Clear input"
                            onClick={() => setSpecies('')}
                        />
                    }
                />
            </div>
            <div className="inputWrapper">
                <label htmlFor="episode-input">Episode</label>
                <MultiSelect
                    id="episode-input"
                    data={allEpisodesData.map((episode) => {
                        return {
                            label: episode.name,
                            value: String(episode.id)
                        };
                    })}
                    value={episodes}
                    onChange={(items) => setEpisodes(items)}
                />
            </div>
        </section>
    </div>
  )
}

export default Header;
