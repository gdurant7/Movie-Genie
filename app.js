import * as decision from './decision.js';
import * as formHandler from './form-handler.js';
import * as dataStore from './data-store.js';
import * as tableRender from './table-render.js';
import * as renderDecision from './ui.js';

console.log('App Loaded');

const movieArray = dataStore.getFromLS();

const formElement = document.getElementById("movieForm");
const clearFormElement = document.getElementById("clearFormButton");
//const clearAllDataButton = document.getElementById("clearAllDataButton");

const maxRuntimeError = document.getElementById('maxRuntimeError')
const noMatchWarning = document.getElementById('noMatchWarning');
const genreWarning = document.getElementById('genreWarning');
const languageError = document.getElementById('languageError');

let isConfirmingResetAll = false;
let resetAllTimeoutID = null;


const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = formHandler.getFormInputs();
    if (!validateForm(formData)) return;

    if (formData.movieRuntime === 334 &&
        formData.language === 'English' &&
        formData.moodType === 'playful' &&
        formData.movieTone === 'comedy' &&
        formData.movieStyle === 'indie') {
        renderDecision.renderRickRoll();
        return;
    }

    const movie = decision.calculateMovieScores(formData);
    if (movie === null) {renderDecision.renderNoMatch(); return}

    const entryToSave = {
        ...formData,
        ...movie,
    };

    if (formData.id){
        const indexToUpdate = movieArray.findIndex((entry) => entry.id === formData.id);

        if (indexToUpdate !== -1) {
            entryToSave.timestamp = movieArray[indexToUpdate].timestamp;
            movieArray[indexToUpdate] = entryToSave;
        }
        else {
            console.warn(`Entry with id ${formData.id} not found, adding as new`);
            entryToSave.id = dataStore.generateUniqueId();
            entryToSave.timestamp = new Date().toISOString();
            movieArray.push(entryToSave);
        }

    } else {
        entryToSave.id = dataStore.generateUniqueId();
        entryToSave.timestamp = new Date().toISOString();
        movieArray.push(entryToSave);
    }
    dataStore.saveToLS(movieArray);
    console.log(movieArray);

    renderDecision.renderDecision(entryToSave);

    tableRender.renderTable(movieArray, {
        onDelete: handleDeleteEntry,
        onEdit: handleEditEntry,
    });

    formHandler.clearForm();

    console.log("Movie Array:", movieArray);
    console.log("Recommendation list:", movie);
    resetAllUIStates();
};

const handleClearForm = () => {

    formHandler.clearForm();
    clearErrorMessages();

    renderDecision.hideResults();

    resetAllUIStates();
    console.log('Form Cleared');
};

const resetAllButtons = () => {
    console.log(resetAllTimeoutID);
    if (resetAllTimeoutID) {
        clearTimeout(resetAllTimeoutID);
    }

    /*
    isConfirmingResetAll = false;
    clearAllDataButton.textContent = 'Clear All Data';
    clearAllDataButton.classList.remove('danger-button');
    clearAllDataButton.classList.remove('confirm-state');
    clearAllDataButton.classList.add('danger-button');
     */

};

const clearErrorMessages = () => {

    maxRuntimeError.textContent = '';
    maxRuntimeError.style.display = 'none';

    noMatchWarning.textContent = '';
    noMatchWarning.style.display = 'none';

    genreWarning.textContent = '';
    genreWarning.style.display = 'none';

}

const validateForm = (formData) => {
    clearErrorMessages()
    let isValid = true;
    const maxRuntime = 300;


    if (isNaN(formData.movieRuntime) || formData.movieRuntime < 0 || (formData.movieRuntime > maxRuntime && formData.movieRuntime !== 334)){
        maxRuntimeError.textContent = 'Please enter a movie runtime between 0 and 300 minutes'
        maxRuntimeError.style.display = 'block';
        isValid = false;
    }

    if (formData.movieRuntime === 334 && formData.language === 'English'){
        maxRuntimeError.textContent = 'Are you sure you want an English movie with 334 runtime??'
        maxRuntimeError.style.display = 'block';
    }

    if (formData.movieTone === 'comedy' && formData.movieStyle === 'indie'){
        genreWarning.textContent = 'Are you sure you want a Comedy, indie film??'
        genreWarning.style.display = 'block';
    }

    // no animated movies in the database
    if (isValid && formData.animated === true) {
        switch (formData.language) {
            case 'German':
            case 'Italian':
            case 'Korean':
            case 'Swedish':
                noMatchWarning.textContent = `Warning: there are no animated ${formData.language} movies available.`;
                noMatchWarning.style.display = 'block';
                isValid = false;
                break;
            default:
                break;
        }
    }

    // max length shorter than the shortest movie for the chosen language
    if (isValid && formData.movieRuntime > 0) {
        let shortestRuntime = 0;

        if (formData.animated === true) {
            switch (formData.language) {
                case 'French': shortestRuntime = 66; break;
                case 'Japanese': shortestRuntime = 71; break;
                case 'Portuguese': shortestRuntime = 80; break;
                case 'Spanish': shortestRuntime = 75; break;
                default: break;
            }
        }
        else {
            switch (formData.language) {
                case 'French': shortestRuntime = 34; break;
                case 'German': shortestRuntime = 76; break;
                case 'Italian': shortestRuntime = 87; break;
                case 'Japanese': shortestRuntime = 67; break;
                case 'Korean': shortestRuntime = 98; break;
                case 'Portuguese': shortestRuntime = 80; break;
                case 'Spanish': shortestRuntime = 75; break;
                case 'Swedish': shortestRuntime = 81; break;
                default: break;
            }
        }

        if (formData.movieRuntime < shortestRuntime) {
            noMatchWarning.textContent = `Warning: no ${formData.language} movies are ${formData.movieRuntime} minutes or shorter. The shortest is ${shortestRuntime} minutes.`;
            noMatchWarning.style.display = 'block';
            isValid = false;
        }
    }

    return isValid;
}

const resetAllUIStates = () => {
    resetAllButtons();
};

const handleDeleteEntry = (id) => {
    console.log(`Delete button clicked for ID:${id}`);

    // 1. Find the index of the entry to delete in our in-memory array.
    const indexToDelete = movieArray.findIndex((entry) => {
        console.log(entry);
        return entry.id === id;
    });

    if (indexToDelete !== -1) {
        // 2. Remove the entry from the in-memory array using splice().
        movieArray.splice(indexToDelete, 1);
        // 3. Save the modified (smaller) array back to localStorage.
        dataStore.saveToLS(movieArray);
        // 4. Re-render the table to reflect the deletion.
        tableRender.renderTable(movieArray, {
            onDelete: handleDeleteEntry,
            onEdit: handleEditEntry,

        });
        // 5. If the table is now empty, hide the results section and clear the form.
        if (movieArray.length === 0) {
            renderDecision.hideResults();
            formHandler.clearForm();
        }
        // Reset states even if entry not found (e.g., error case)
        resetAllUIStates();
    }
    else {
        console.log(`Entry with id ${id} not found for deletion`);
        resetAllUIStates();
    }
};

const handleEditEntry = (id) => {
    console.log(`Edit button clicked for ID:${id}`);
    const entryToEdit = movieArray.find((entry) => entry.id === id);
    if (entryToEdit) {
        formHandler.populateFormForEdit(entryToEdit);
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
    resetAllUIStates();
};


/*
const performClearAllData = () => {

    movieArray.length = 0;
    dataStore.clearAllEntries();
    tableRender.renderTable(movieArray);
    console.log("In-memory array cleared:", movieArray);
    formHandler.clearForm();
    renderDecision.hideResults();
    resetAllUIStates();
};
*/

const init = () => {
    formElement.addEventListener("submit", handleFormSubmit);
    clearFormElement.addEventListener("click", handleClearForm);
    renderDecision.hideResults();

    /*    clearAllDataButton.addEventListener('click', function (event){
            event.stopPropagation();
            if(isConfirmingResetAll) {
                performClearAllData(); }
            else {
                isConfirmingResetAll = true;
                clearAllDataButton.textContent = 'Are you sure? Click again';
                clearAllDataButton.classList.add('confirm-state');
                resetAllTimeoutID = setTimeout(function (){
                    resetAllButtons();
                    console.log('Clear All confirmation timed out');
                }, 3000); // 3 seconds
            }

        }); */
    tableRender.renderTable(movieArray, {
        onDelete: handleDeleteEntry,
        onEdit: handleEditEntry,
    });
};

document.addEventListener("DOMContentLoaded", init);