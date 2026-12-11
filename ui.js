const resultsContainer = document.getElementById('decisionObj');

const movieTitleDisplay = resultsContainer.querySelector('#movieTitle');
const movieRuntimeDisplay = resultsContainer.querySelector('#movieRuntime');
const animatedDisplay = resultsContainer.querySelector('#animatedDisplay');
const movieToneDisplay = resultsContainer.querySelector('#movieTone');
const movieStyleDisplay = resultsContainer.querySelector('#movieStyle');
const moviePlot = resultsContainer.querySelector('#moviePlot');
const movieLanguageDisplay = resultsContainer.querySelector('#movieLanguage');
const displayElement = resultsContainer.querySelector('#Display');

const noMatchMessage = document.createElement('p');
noMatchMessage.textContent = 'No movies matched your current choices. Try adjusting your runtime, language, or animation settings.';
noMatchMessage.style.display = 'none';
resultsContainer.appendChild(noMatchMessage);

const rickRollContainer = document.createElement('div');
rickRollContainer.style.display = 'none';
resultsContainer.appendChild(rickRollContainer);

const hideRickRoll = () => {
    rickRollContainer.innerHTML = '';
    rickRollContainer.style.display = 'none';
};

const formatAnimated = (isAnimated) => {
    if (isAnimated) return 'YES';
    else return 'NO';
};

export const renderDecision = (decisionObj) => {
    hideRickRoll();
    resultsContainer.style.display = 'block';
    noMatchMessage.style.display = 'none';
    displayElement.style.display = 'block';

    movieTitleDisplay.textContent = `Title: ${decisionObj.decision}`;
    movieRuntimeDisplay.textContent = `Runtime: ${decisionObj.movieRuntime}`;
    animatedDisplay.textContent =  `Animated: ${formatAnimated(decisionObj.animated)}`;
    movieLanguageDisplay.textContent = `Language: ${decisionObj.language}`;
    movieToneDisplay.textContent = `Genre: ${decisionObj.movieTone}`;
    movieStyleDisplay.textContent = `Genre: ${decisionObj.movieStyle}`;
    moviePlot.textContent = `Plot: ${decisionObj.moviePlot}`;

};

export const renderNoMatch = () => {
    hideRickRoll();
    resultsContainer.style.display = 'block';
    displayElement.style.display = 'none';
    noMatchMessage.style.display = 'block';
};

export const renderRickRoll = () => {
    resultsContainer.style.display = 'block';
    displayElement.style.display = 'none';
    noMatchMessage.style.display = 'none';
    rickRollContainer.style.display = 'block';
    rickRollContainer.innerHTML = '<iframe style="max-width: 100%;" width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" title="Video" allow="autoplay; encrypted-media" allowfullscreen></iframe>';
};

export const hideResults = () => {
    hideRickRoll();
    resultsContainer.style.display = 'none';
};