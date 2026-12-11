# My Decision Making App

## Project Title
Movie Genie

## Description
This app is designed to help track and make suggestions of movies to watch.

## Input Types Used
A list of possible movies with genre types. This list, combined with their types, is used to suggest movies based on other inputs. Other inputs include previously watched movies and current mood. Previously watched movies prevent repeat suggestions, and current mood is used to improve the quality of movie suggestions.

## Color Palette
A muted dark or navy for low-light and dark rooms, with gray text and a slate gray for borders.

- `#1E1E2E`
- `#0A0A1F`
- `#DCDCE6`
- `#2A2A38`

## Step 5 Planning

### 1. What new input will you add?
A foreign language dropdown box (`<select>`) placed alongside the "Animated Only" checkbox. The dropdown will have a list of languages for the user to choose from (for example: English, Japanese, Korean, French, Spanish). The default option will be "Any Language" so the app works the same as before if the user does not pick one.

### 2. How will this change your logic?
The language dropdown will act as a hard filter in `decision.js`. Inside `calculateMovieScores`, while looping through the movies, any movie whose `language` does not match the selected language will be skipped with `continue`, the same way movies longer than the max runtime are skipped now. Only movies in the chosen language will be scored and considered for the final suggestion. If "Any Language" is selected, no movies are skipped by language.


## Step 6 Planning: Validation

### Current Mood (`moodType`, radio buttons)
1. **Required:** No. Automatically set by default (Default is Drained).
2. **Boundary:** Must be one of the four options: Drained, Playful or Happy, Restless, Reflective.
3. **Error Message:** None, validation is not needed.

### Max length (`movieRuntime`, `maxRuntime`)
1. **Required:** Sometimes. The default is 0, but an upper limit might be needed.
2. **Boundary:** Whole number from 0 to 300 minutes. Negative numbers are not allowed.
3. **Error Message:** "Please enter a length between 0 and 300 minutes."

### Animated Only (`animated`, checkbox)
1. **Required:** No validation needed.
2. **Boundary:** Is not checked for any, or is checked for only animated.
3. **Error Message:** None, validation is not needed.

### Language (`language`, dropdown)
1. **Required:** No. Automatically set by default (Default is Any).
2. **Boundary:** Must be one of the listed options: Any, English, French, German, Italian, Japanese, Korean, Portuguese, Spanish, Swedish.
3. **Error Message:** None, validation is not needed.

### Primary Genre (`movieTone`, radio buttons)
1. **Required:** No. Automatically set by default (Default is Action).
2. **Boundary:** Must be one of the four options: Action or Thriller, Comedy, Drama or Romance, Horror or Mystery.
3. **Error Message:** None, validation is not needed.

### Secondary Genre (`movieStyle`, radio buttons)
1. **Required:** No. Automatically set by default (Default is Sci-Fi or Fantasy).
2. **Boundary:** Must be one of the four options: Sci-Fi or Fantasy, Family, Indie, Historical.
3. **Error Message:** None, validation is not needed.

### Special Note: No Matching Movies
Some combinations of inputs leave no movies after the filters in `decision.js`. Example: Animated Only, Korean, a short max length. The app then has no movie to pick and throws an error.

**Not sure how to validate this.** The check cannot happen from the form values alone, because it depends on the movie list.


- **Error Message:** "No movies match your choices. Please change your choices and try again."