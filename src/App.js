import "./styles.css";
import { Painting } from "./PaintTest.js";
import ShareModal from "./ShareModal.js";
import { randomNumSeeded, currentDateAsInteger } from "./random.js";
import { useState, useEffect } from "react";

const numPaintings = 100;
const paintingsUrl = `https://api.artic.edu/api/v1/artworks/search?query[term][artwork_type_id]=1&limit=${numPaintings}&fields=id,title,image_id,artist_title,image_id`;
const paintingInfoUrl = "https://api.artic.edu/api/v1/artworks/";

// Todo:
// Clear text after every Answer
// Handle running out of tries and losing
// Use CSS framework
// Show winning / share modal
// Create local git repo, create react app (use react website), put on gitpages
// Add fuzzy answer matching (case insensitivity, ignore punctuation etc)
// Refactor and clean up
// Check to make sure seeded random square function changes based on day
// Figure out how to add border to whole painting dimensions
// Create a log of the previous days paintings
// Show the painting title and artist on the share modal

export default function App() {
  const [paintings, setPaintings] = useState();
  const [paintingInfo, setPaintingInfo] = useState();
  const [paintingImageUrl, setPaintingImageUrl] = useState();
  const [numTries, setNumTries] = useState(0);
  const [guessText, setGuessText] = useState("");
  const [hasWon, setHasWon] = useState(false);

  const triesLimit = 5;

  let imageUrl = paintingInfo ? getImageUrl(paintingInfo.image_id) : "";
  // Fetch painting list
  useEffect(() => {
    let paintingsList = fetch(paintingsUrl)
      .then((res) => res.json())
      .then((paintingsData) => {
        // setPaintings(paintingData.data);
        // console.log(paintingData.data);
        // Todo: get length of paintingdata.data
        const randomIndex = randomNumSeeded(numPaintings);
        // const { id, title, image_id, artist_title } =
        //   paintingData.data[randomIndex];
        const paintingData = paintingsData.data[randomIndex];
        setPaintingInfo(paintingData);
        console.log(paintingData);
        console.log(paintingData);
        // return fetch(getImageUrl(paintingData.image_id));
        return fetch(paintingInfoUrl + paintingData.id); // Unnecessary (all info is included in initial fetch)
      });
    // .then((res) => {
    //   console.log(res);
    //   return res.json();
    // })
    // .then((data) => {
    //   console.log(data);
    // });
    return () => {
      // cleanup
    };
  }, []);

  function onTryButtonClick() {
    console.log("ontrybuttonclick");
    console.log("guess text: " + guessText);

    if (guessText == paintingInfo.artist_title) {
      console.log("guess text: " + guessText);
      // Use fuzzy equality?
      // alert(
      //   `You won after ${numTries + 1} ${numTries + 1 == 1 ? "try" : "tries"}!`
      // );
      console.log(generateShareText(numTries + 1, triesLimit));
      setHasWon(true);
    } else {
      // Display message / final guess if tries is 5 at this point
      setNumTries(numTries + 1);
    }
  }

  function onGuessFormSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    console.log(e);
  }

  function handleGuessInputChange(e) {
    setGuessText(e.target.value);
    console.log(e.target.value);
  }

  function onModalClose() {
    setHasWon(false);
  }

  return (
    <div className="App">
      <h1>Paintle</h1>
      <Painting imgSrc={imageUrl ? imageUrl : ""} tries={numTries} />
      <div>
        Attempts left: {triesLimit - numTries}/{triesLimit}
      </div>
      <br />
      <form className="guessForm" onSubmit={onGuessFormSubmit}>
        <label>
          Guess the artist:
          <input onChange={handleGuessInputChange} />
        </label>
        <button onClick={onTryButtonClick}>Answer</button>
      </form>
      {hasWon ? (
        <ShareModal handleClose={onModalClose}>
          <h2>{`You won after ${numTries + 1} ${
            numTries + 1 == 1 ? "try" : "tries"
          }!`}</h2>
          <h3>
            The painting is {paintingInfo.title} by {paintingInfo.artist_title}.
          </h3>
          <textarea style={{ resize: "none" }}>
            {generateShareText(numTries + 1, triesLimit)}
          </textarea>
          <button>Copy</button>
        </ShareModal>
      ) : null}
    </div>
  );
}

function getImageUrl(id) {
  return `https://www.artic.edu/iiif/2/${id}/full/843,/0/default.jpg`;
}

function generateShareText(triesNeeded, maxTries) {
  // Maybe change this to only show how many tries they took to get it right
  const correct = "🟢";
  const incorrect = "🔴";
  let emojiString = "";

  for (let i = 0; i < maxTries; i++) {
    if (i + 1 >= triesNeeded) {
      emojiString = emojiString + correct;
    } else {
      emojiString = emojiString + incorrect;
    }
  }
  return emojiString;
}
