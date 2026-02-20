import "./CharacterOverlay.css";
import { useEffect, useState } from 'react'
import { CloseButton } from '@mantine/core';
import type { Character, Episode } from "../types/index.ts";

function CharacterOverlay({openCardContent, allEpisodesData}: {openCardContent: Character | null, allEpisodesData: Episode[] | null}) {

    const [errorMsgEpisode, setErrorMsgEpisode] = useState<string | null>("");
    const [spinnerEpisode, setSpinnerEpisode] = useState<boolean>(false);
    const [episodeData, setEpisodeData] = useState<Episode | null>(null);

    const loadEpisodeData = (episode: string) => {
        console.log('Loading episode:', episode);
        setSpinnerEpisode(true);
        fetch(episode, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => {
            res.json().then(data => {
                setErrorMsgEpisode(null)
                setSpinnerEpisode(false);
                setEpisodeData(data)
            })
        }).catch(err => {
            console.error('Error while calling backend ', err)
            setSpinnerEpisode(false);
            setErrorMsgEpisode("Error while fetching data")
        })
    }

    useEffect(() => {
        if (openCardContent) {
            console.log('Selected character:', openCardContent, allEpisodesData);
        }
    }, [openCardContent, allEpisodesData]);

  return (
    <>
        {openCardContent && (
          <div className="modalWrapper">
            <section className="flex flex-row align-center gap-2">
                <img src={openCardContent.image} alt={openCardContent.name} />
                <div className="flex flex-col gap-1">
                    <div className="listItem" style={{ fontSize: '24px' }}>
                        <div>{openCardContent.name}</div>
                    </div>
                    <div className="listItem">
                        <label>Status:</label>
                        <div>{openCardContent.status}</div>
                    </div>
                    <div className="listItem">
                        <label>Species:</label>
                        <div>{openCardContent.species}</div>
                    </div>
                    <div className="listItem">
                        <label>Gender:</label>
                        <div>{openCardContent.gender}</div>
                    </div>
                    <div className="listItem">
                        <label>Origin:</label>
                        <div className="ellipsis" title={openCardContent?.origin?.name}>
                        {openCardContent?.origin?.name}
                        </div>
                    </div> 
                    <div className="listItem">
                        <label>Location:</label>
                        <div className="ellipsis" title={openCardContent?.location?.name}>
                        {openCardContent?.location?.name}
                        </div>
                    </div> 
                    <div className="listItem">
                        <label>Created:</label>
                        <div>{new Date(openCardContent.created).toLocaleDateString("de-DE")}</div>
                    </div>
                </div>

            </section>

            <section>
                <div>
                    <label>Episodes:</label>
                    <div className="episodeWrapper">
                        
                        {episodeData && !spinnerEpisode && !errorMsgEpisode ? (
                            <div className="episodeDataWrapper">
                                <CloseButton
                                    className="closeBtn"
                                    aria-label="Clear input"
                                    onClick={() => setEpisodeData(null)}
                                />
                                <div className="listItem">
                                    <label>Episode Name:</label>
                                    <div>{episodeData?.name || "No Data"}</div>
                                </div>
                                <div className="listItem">
                                    <label>Episode:</label>
                                    <div>{episodeData?.episode || "No Data"}</div>
                                </div>
                                <div className="listItem">
                                    <label>Air Date:</label>
                                    <div>{episodeData?.air_date || "No Data"}</div>
                                </div>
                            </div>
                        ) : ""}

                        {errorMsgEpisode && <div className="error">{errorMsgEpisode}</div>}

                        {spinnerEpisode && <div className="spinner">Loading...</div>}

                        {!openCardContent?.episode.length && <div className="error">No data</div>}

                        {!episodeData && !spinnerEpisode && !errorMsgEpisode && openCardContent?.episode && allEpisodesData && allEpisodesData.map((ep: Episode) => {
                            if(openCardContent?.episode.some(e => e == ep.url)) {
                                return (
                                    <div className="episodeListItem" title={ep.name} key={ep.id} onClick={() => loadEpisodeData(ep.url)}>
                                        {ep.name || "No Data"}
                                    </div>
                                );
                            }
                        })}
                    </div>
                </div>
            </section>
          </div>
        )}
    </>
  );
}

export default CharacterOverlay;
