const historyTable = document.getElementById('historyTable');
const historyTableBody = historyTable.querySelector('tbody');
const noEntriesMessage = document.getElementById('noEntriesMessage');

/*
const clearAllDataButton = document.getElementById('clearAllDataButton');
*/

let _currentCallbacks = {};

const formatDateForDisplay = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-GB', {
        year: '2-digit', month: '2-digit', day: '2-digit'
    });
};

const animatedDisplay = (isAnimatedCheck) => {
    if (isAnimatedCheck) {
        return 'YES';
    } else {
        return 'NO';
    }
};


const createTableRow = (data) => {
    const row = document.createElement('tr');

    row.dataset.id = data.id;

    row.innerHTML = `
  <td>${formatDateForDisplay(data.timestamp)}</td>
  <td>${data.decision}</td>
  <td>${data.movieRuntime}</td>
  <td>${animatedDisplay(data.animated)}</td>
  <td>${data.language}</td>
  <td>${data.movieTone}</td>
  <td>${data.movieStyle}</td>
  <td>${data.moviePlot}</td>
  <td class = "action-cell"> 
  <button class="action-button edit" data-id="${data.id}">Edit</button>
  <button class="action-button delete" data-id="${data.id}">Delete</button>
  </td>`;
    return row;
};


export const renderTable = (data, callbacks) => {
    historyTableBody.innerHTML = '';

    _currentCallbacks = callbacks;

    console.log('Inside renderTable');

    if (data.length === 0) {
        historyTable.style.display = 'none';
        noEntriesMessage.style.display = 'block';
        /*
        clearAllDataButton.style.display = 'none';
         */
        return;
    } else {
        historyTable.style.display = 'table';
        noEntriesMessage.style.display = 'none';
        /*
        clearAllDataButton.style.display = 'block';
         */
    }

    const sortedData = [...data].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    for (const entry of sortedData) {
        console.log(entry);

        const rowElement = createTableRow(entry);
        historyTableBody.appendChild(rowElement);
    }
};

const handleTableClicks = (event) => {
    const target = event.target;
    const id = target.dataset.id;

    if (target.classList.contains('delete') && typeof _currentCallbacks.onDelete === 'function') {
        _currentCallbacks.onDelete(id);
    }
    else if (target.classList.contains('edit') && typeof _currentCallbacks.onEdit === 'function') {
        _currentCallbacks.onEdit(id);
    }
};

historyTableBody.addEventListener('click', handleTableClicks);