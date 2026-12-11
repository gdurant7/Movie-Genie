import * as allMovies from './movieDatabase.js';

const SCORE_TIERS = 3;

const calculateMoodType = (movie, userPreferences) => {
    let moodTotal = 0;
    if (movie.moodType === userPreferences.moodType) moodTotal += 5;

    return moodTotal;
};

const calculateMovieTone = (movie, userPreferences) => {
    let toneTotal = 0;
    if (movie.movieTone === userPreferences.movieTone) toneTotal += 5;
    return toneTotal;
};

const calculateMovieStyle = (movie, userPreferences) => {
    let styleTotal = 0;
    if (movie.movieStyle === userPreferences.movieStyle) styleTotal += 5;
    return styleTotal;
};

export const isAllDefaults = (userPreferences) => {
    if (userPreferences.moodType !== 'drained') return false;
    if (userPreferences.movieRuntime !== 0) return false;
    if (userPreferences.animated !== false) return false;
    if (userPreferences.language !== 'Any') return false;
    if (userPreferences.movieTone !== 'action') return false;
    if (userPreferences.movieStyle !== 'scifi') return false;

    return true;
};

export const calculateMovieScores = (userPreferences) => {
    let selectMovies;
    let scoredMovies = [];

    if (userPreferences.animated === true) {
        selectMovies = allMovies.movieDatabase.filter((movie) => movie.animated === true);
    }
    else {
        selectMovies = allMovies.movieDatabase;
    }

    for (const movie of selectMovies) {
        if (userPreferences.movieRuntime > 0 && movie.movieRuntime > userPreferences.movieRuntime) {continue;}
        if (userPreferences.language !== 'Any' && movie.language !== userPreferences.language) {continue;}

        const moodTotal = calculateMoodType(movie, userPreferences);
        const toneTotal = calculateMovieTone(movie, userPreferences);
        const styleTotal = calculateMovieStyle(movie, userPreferences);

        const movieScore = moodTotal + toneTotal + styleTotal;

        scoredMovies.push({
            decision: movie.title,
            title: movie.title,
            movieRuntime: movie.movieRuntime,
            movieTone: movie.movieTone,
            movieStyle: movie.movieStyle,
            animated: movie.animated,
            language: movie.language,
            moviePlot: movie.plot,
            score: movieScore,
            picked: movie.picked
        });
    }

    // no movies passed the filters, return null so the app does not crash
    if (scoredMovies.length === 0) return null;

    const passedFilterCount = scoredMovies.length; // how many movies passed the filters

    // skips picked movies, but only if at least one unpicked movie is left
    const unpickedMovies = scoredMovies.filter((movie) => movie.picked !== true);
    if (unpickedMovies.length > 0) scoredMovies = unpickedMovies;

    // sorts movies by score, highest first
    scoredMovies.sort((a, b) => b.score - a.score);

    let tierCount = 0;  // keep track of tiers
    let previousScore = null; // start at no number so first movie counts as tier 1
    let cutoffIndex = scoredMovies.length;

    for (let i = 0; i < scoredMovies.length; i++) {
        if (scoredMovies[i].score !== previousScore) {
            tierCount++;
            previousScore = scoredMovies[i].score;
        }

        if (tierCount > SCORE_TIERS) {
            cutoffIndex = i;
            break;
        }
    }

    scoredMovies.length = cutoffIndex; // removes movies that are not in top 3 tiers

    // randomly choose one of the remaining movies
    const randomIndex = Math.floor(Math.random() * scoredMovies.length);
    const topMovie = scoredMovies[randomIndex];

    // only change picked when more than one movie passed the filters
    if (passedFilterCount > 1) {
        for (const movie of allMovies.movieDatabase) {
            movie.picked = movie.title === topMovie.title;
        }
    }

    return {
        decision: topMovie.title,
        title: topMovie.title,
        movieRuntime: topMovie.movieRuntime,
        movieTone: topMovie.movieTone,
        movieStyle: topMovie.movieStyle,
        animated: topMovie.animated,
        language: topMovie.language,
        moviePlot: topMovie.moviePlot
    };
};