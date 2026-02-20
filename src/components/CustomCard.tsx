import { ThemeIcon, Card, Image, Text, Group } from "@mantine/core";
import { IconHeart } from "@tabler/icons-react";
import { useState } from 'react'
import "./CustomCard.css";
import type { Character } from "../types/index.ts";

interface IconStyle {
  from: string;
  to: string;
  deg: number;
}

function CustomCard({ character, favorite, openCard, addToFavorites }: { character: Character, favorite: boolean, addToFavorites: (character: Character) => void, openCard: (character: Character) => void }) {  
  const iconStyleHover: IconStyle = { from: "#ff9900ff", to: "#d56b00ff", deg: 180 };
  const iconStyleBase: IconStyle = { from: "#8b98b3ff", to: "#7d89a3ff", deg: 180 };
  const iconStyleFavor: IconStyle = { from: "#ff0008ff", to: "#8e0606ff", deg: 180 };
  const [iconStyle, setIconStyle] = useState(iconStyleBase);
  const [cardHover, setCardHover] = useState("sm");

  const addCharacterToFavorites = (e: React.MouseEvent, character: Character) => {
    e.stopPropagation();
    addToFavorites(character);
  };

  const changeIconStyle = (style: IconStyle) => {
    if(favorite) { return }
    setIconStyle(style);
  };

  return (
    <div className="customCardWrapper" onClick={() => openCard(character)}>
      <Card shadow={cardHover} padding="md" radius="sm" withBorder onMouseEnter={() => {setCardHover("md")}} onMouseLeave={() => {setCardHover("sm")}}>
        <Card.Section>
          <Image src={character?.image} height={200} alt={character?.name} />
        </Card.Section>

        <Group className="headerGroup" justify="space-between" mt="md" mb="xs">
          <Text lineClamp={1} fw={500}>{character?.name}</Text>
          <ThemeIcon
            className="iconHeart"
            variant="gradient"
            size="md"
            aria-label="Gradient action icon"
            onMouseEnter={() => {changeIconStyle(iconStyleHover)}}
            onMouseLeave={() => {changeIconStyle(iconStyleBase)}}
            gradient={favorite ? iconStyleFavor : iconStyle}
            onClick={(e) => addCharacterToFavorites(e, character)}
          >
            <IconHeart />
          </ThemeIcon>
        </Group>

        <section>
          <div className="listItem">
            <label>Status:</label>
            <div>{character?.status}</div>
          </div>
          <div className="listItem">
            <label>Species:</label>
            <div>{character?.species}</div>
          </div>
          <div className="listItem">
            <label>Gender:</label>
            <div>{character?.gender}</div>
          </div>
          <div className="listItem">
            <label>Location:</label>
            <div className="ellipsis" title={character?.location?.name}>
              {character?.location?.name}
            </div>
          </div>
        </section>
      </Card>
    </div>
  );
}

export default CustomCard;
