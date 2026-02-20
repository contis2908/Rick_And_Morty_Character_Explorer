import "./Main.css";
import { useState, useEffect } from 'react'
import { Flex, Modal, Pagination } from '@mantine/core';
import Header from "./Header.tsx"
import CustomCard from "./CustomCard.tsx"
import type { Character, Episode, CharacterFilters } from "../types/index.ts";
import CharacterOverlay from "./CharacterOverlay.tsx";


function Main() {
    const [openCardContent, setOpenCardContent] = useState<Character | null>(null);
    const [data, setData] = useState<Character[]>([]);
    const [favorites, setFavorites] = useState<Character[]>([]);
    const [errorMsg, setErrorMsg] = useState<string | null>("");
    const [spinner, setSpinner] = useState<boolean>(false);
    const [apiPageCount, setApiPageCount] = useState<number>(0);
    const [activePage, setActivePage] = useState<number>(1);
    const [allEpisodesData, setAllEpisodesData] = useState<Episode[] | []>([]);
    const [filters, setFilters] = useState<CharacterFilters | null>({
        name: "",
        species: "",
        gender: "",
        status: "",
        episodes: undefined,
    });
    const [openFavorites, setOpenFavorites] = useState<boolean>(false);
    const baseUrl = "https://rickandmortyapi.com/api/character"
    const [debounceTimer, setDebounceTimer] = useState<number | undefined>(undefined);

    const loadEpisodes = () => {
        for (let page = 1; page <= 3; page++) {
            fetch(`https://rickandmortyapi.com/api/episode?page=${page}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            }).then(res => {
                res.json().then(data => {
                    console.log('Response from backend episodes ', data)
                    setAllEpisodesData((allEpisodes) => [...allEpisodes, ...data.results]);
                })
            }).catch(err => {
                console.error('Error while calling backend for episodes ', err)
            })
        }

    }

    const loadData = (url: string, page: number, filters: CharacterFilters | null) => {
        setSpinner(true);
        url = url + `?page=${page}`
        if(filters?.name) {
            url = url + `&name=${filters?.name}`
        }
        if(filters?.status) {
			url = url + `&status=${filters?.status}`
        }
        if(filters?.species) {
            url = url + `&species=${filters?.species}`
        }
        if(filters?.gender) {
            url = url + `&gender=${filters?.gender}`
        }
        fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => {
            res.json().then(data => {
                console.log('Response from backend ', data)
                setApiPageCount(data?.info?.pages);
                setErrorMsg(null)
                setSpinner(false);
                setData(data.results)
            })
        }).catch(err => {
            console.error('Error while calling backend ', err)
            setSpinner(false);
            setErrorMsg("Error while fetching data")
        })
    }

    const getFavFromLocaleStorage = () => {
        const favorites = localStorage.getItem("favorites");
        if (favorites) {
            console.log("Set favorites from localStorage ", JSON.parse(favorites));
            setFavorites(JSON.parse(favorites));
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            loadData(baseUrl, 1, null)
            loadEpisodes()
            getFavFromLocaleStorage()
        }, 0)
        return () => clearTimeout(timer)
    }, [baseUrl])

    const updateFilters = (newFilters: CharacterFilters) => {
        if(newFilters.name === filters?.name && newFilters.species === filters?.species && newFilters.gender === filters?.gender && newFilters.status === filters?.status) {
            return
        }
        console.log('Updated filters:', newFilters);
        clearTimeout(debounceTimer);
        setDebounceTimer(setTimeout(() => {
            setFilters(newFilters);
            loadData(baseUrl, activePage, newFilters);
        }, 500));
    }

    const pageChange = (page: number) => {
        setActivePage(page);
        loadData(baseUrl, page, filters);
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }

    const addToFavorites = (character: Character) => {
        console.log('Adding character to favorites:', character);
        if (!favorites.map((fav) => fav.id).includes(character.id)) {
            setFavorites((prevFavorites) => {
                const updatedFavorites = [...prevFavorites, character];
                localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
                return updatedFavorites;
            });
        } else {
            setFavorites((prevFavorites) => {
                const updatedFavorites = prevFavorites.filter((fav) => fav.id !== character.id);
                localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
                return updatedFavorites;
            });
        }
    };

    const computeCardArea = (openFavorites: boolean, favorites: Character[], data: Character[]) => {
        if(openFavorites && favorites.length){
            console.log('Displaying favorites:', favorites);
            return favorites.map((character: Character) => (
                <CustomCard key={character?.id} favorite={true} character={character} openCard={setOpenCardContent} addToFavorites={addToFavorites} />
            ))
        } else if(openFavorites) {
            return <div className="noData">No favorites found</div>;
        }
        if(!openFavorites && data.length) {
            return data.filter((character: Character) => {
                if(filters?.episodes && filters?.episodes.length) {
                    for (const episode of filters.episodes) {
                        if (character.episode.some(ep => ep.includes(episode))) {
                            return true;
                        }
                    }
                    return false;
                } else {
                    return true;
                }
            }).map((character: Character) => (
                <CustomCard key={character?.id} favorite={favorites.map((fav) => fav.id).includes(character.id)} character={character} openCard={setOpenCardContent} addToFavorites={addToFavorites} />
            ))
        } else {
            return <div className="noData">No characters found</div>;
        }
    };

  return (
    <div className="app">
		<header>
			<Header updateFilters={updateFilters} allEpisodesData={allEpisodesData} favCount={favorites.length} favOpen={openFavorites} openFavorites={() => setOpenFavorites(!openFavorites)} />
		</header>
		<main>
			{spinner && <div className="spinner">Loading...</div>}
			{!errorMsg && !spinner ? (
				<>
					<Flex
						className="flexWrapper"
						mih={50}
						gap="md"
						align="flex-start"
						direction="row"
						wrap="wrap"
					>
						{ computeCardArea(openFavorites, favorites, data) }
					</Flex>
					<div className={`pagination ${openFavorites ? 'hidden' : ''}`}>
						<Pagination total={apiPageCount} value={activePage} onChange={pageChange} color="#8b98b3ff" size="lg" />
					</div>
				</>
			) : (
				<div className="error">{errorMsg}</div>
			)}
		</main>

    	<Modal size="600" opened={!!openCardContent} onClose={() => setOpenCardContent(null)} title={`Character: ${openCardContent?.name}`} centered>
        	<CharacterOverlay allEpisodesData={allEpisodesData} openCardContent={openCardContent} />
      	</Modal>
    </div>
  );
}

export default Main;
