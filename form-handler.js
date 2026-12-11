//dom references

const movieForm = document.getElementById('movieForm');
const moodTypeRadios = movieForm.querySelectorAll('input[name="moodType"]');
const maxRuntimeInput = movieForm.querySelector('#maxRuntime');
const isAnimatedInput = movieForm.querySelector('#animated');
const movieToneRadios = movieForm.querySelectorAll('input[name="movieTone"]');
const movieStyleRadios = movieForm.querySelectorAll('input[name="movieStyle"]');
const movieIdInput = movieForm.querySelector('#movieId');
const submitButton = document.getElementById('submitButton');
const languageInput = movieForm.querySelector('#language');

const getSelectedRadioValue = (radioButtons) => {
    for (const radio of radioButtons) {
        if (radio.checked) {
            console.log(`${radio.value} has attribute of ${radio.checked}`);
            return radio.value;
        }
    }
    return null;
};

const setSelectedRadioValue = (radioButtons, valueToSet) => {
    for (const radio of radioButtons) {
        if (radio.value === valueToSet) {
            radio.checked = true;
            break;
        }
    }
};

export const getFormInputs = () => {

    return {
        id: movieIdInput.value || null,
        moodType: getSelectedRadioValue(moodTypeRadios),
        movieRuntime: parseInt(maxRuntimeInput.value),
        animated: isAnimatedInput.checked,
        language: languageInput.value,
        movieTone: getSelectedRadioValue(movieToneRadios),
        movieStyle: getSelectedRadioValue(movieStyleRadios)
    };

};

export const populateFormForEdit = (entry) => {
    movieIdInput.value = entry.id;
    maxRuntimeInput.value = entry.movieRuntime;
    isAnimatedInput.checked = entry.animated;
    languageInput.value = entry.language;
    setSelectedRadioValue(moodTypeRadios, entry.moodType);
    setSelectedRadioValue(movieToneRadios, entry.movieTone);
    setSelectedRadioValue(movieStyleRadios, entry.movieStyle);
    submitButton.textContent = 'Update Wish';
    console.log(`Form populated for editing entry id: ${entry.id}`);
};

export const clearForm = () => {
    movieForm.reset();
    movieIdInput.value = '';
    maxRuntimeInput.value = 0;
    moodTypeRadios[0].checked = true;
    movieToneRadios[0].checked = true;
    movieStyleRadios[0].checked = true;
    submitButton.textContent = 'Wish';
    console.log('Form cleared');
};