import dataset from './mock-data.js';

const searchInput = document.getElementById('searchInput');
const searchIcon = document.querySelector('.search-icon');
const tableContainer = document.getElementById('tablePaginated');

const rowsPerPage = 10;
let currentPage = 1;
let filteredData = [...dataset];
let sortColumn = null;
let sortDirection = 'asc';
let searchTimer = null;
const SEARCH_DELAY = 100;

function getTotalPages() {
    return Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
}

function sortFilteredData() {
    if (!sortColumn) return;

    filteredData.sort((a, b) => {
        const aValue = a[sortColumn];
        const bValue = b[sortColumn];

        if (typeof aValue === 'number' && typeof bValue === 'number') {
            return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
        }

        const aText = String(aValue).toLowerCase();
        const bText = String(bValue).toLowerCase();

        if (aText < bText) return sortDirection === 'asc' ? -1 : 1;
        if (aText > bText) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });
}

function toggleSort(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = column;
        sortDirection = 'asc';
    }
    sortFilteredData();
}

function getSortIcon(column) {
    if (sortColumn !== column) {
        return '<span class="material-symbols-outlined sort-icon" aria-hidden="true">sort</span>';
    }
    const icon = sortDirection === 'asc' ? 'arrow_upward' : 'arrow_downward';
    return `<span class="material-symbols-outlined sort-icon" aria-hidden="true">${icon}</span>`;
}

function getAriaSort(column) {
    if (sortColumn !== column) return 'none';
    return sortDirection;
}

function scheduleSearch() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        handleSearch();
    }, SEARCH_DELAY);
}

searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        clearTimeout(searchTimer);
        handleSearch();
    }
});

searchInput.addEventListener('keyup', scheduleSearch);
searchInput.addEventListener('change', handleSearch);

if (searchIcon) {
    searchIcon.addEventListener('click', () => {
        clearTimeout(searchTimer);
        handleSearch();
    });
}

async function filterDataset(query) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const normalizedQuery = query.toLowerCase();
            const result = dataset.filter((item) => {
                const searchable = `${item.id} ${item.title} ${item.type} ${item.department}`.toLowerCase();
                return searchable.includes(normalizedQuery);
            });
            resolve(result);
        }, 150);
    });
}

async function handleSearch() {
    const query = searchInput.value.trim();

    console.log('Realizando busca para:', query);

    if (query.length < 3) {
        filteredData = [...dataset];
    } else {
        filteredData = await filterDataset(query);
    }

    sortFilteredData();
    currentPage = 1;
    renderTable(currentPage);
}

function createTableRows(page) {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const pageItems = filteredData.slice(start, end);

    if (!pageItems.length) {
        return `
            <tr>
                <td colspan="4">Nenhum item encontrado.</td>
            </tr>`;
    }

    return pageItems
        .map((item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.title}</td>
                <td>${item.type}</td>
                <td>${item.department}</td>
            </tr>`)
        .join('');
}

function renderTable(page = 1) {
    const totalPages = getTotalPages();
    currentPage = Math.min(Math.max(page, 1), totalPages);

    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th><button type="button" class="sort-button" data-sort="id" aria-sort="${getAriaSort('id')}">ID ${getSortIcon('id')}</button></th>
                    <th><button type="button" class="sort-button" data-sort="title" aria-sort="${getAriaSort('title')}">Título ${getSortIcon('title')}</button></th>
                    <th><button type="button" class="sort-button" data-sort="type" aria-sort="${getAriaSort('type')}">Tipo ${getSortIcon('type')}</button></th>
                    <th><button type="button" class="sort-button" data-sort="department" aria-sort="${getAriaSort('department')}">Departamento ${getSortIcon('department')}</button></th>
                </tr>
            </thead>
            <tbody>
                ${createTableRows(currentPage)}
            </tbody>
        </table>
        <div class="pagination">
            <button data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Anterior</button>
            ${Array.from({ length: totalPages }, (_, index) => `
                <button class="page-button${index + 1 === currentPage ? ' active' : ''}" data-page="${index + 1}">${index + 1}</button>`).join('')}
            <button data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Próxima</button>
        </div>`;

    tableContainer.innerHTML = tableHtml;
}

tableContainer.addEventListener('click', (event) => {
    const sortButton = event.target.closest('button.sort-button[data-sort]');
    if (sortButton) {
        const column = sortButton.dataset.sort;
        toggleSort(column);
        currentPage = 1;
        renderTable(currentPage);
        return;
    }

    const buttonElement = event.target.closest('button[data-page]');
    if (!buttonElement) return;

    const targetPage = Number(buttonElement.dataset.page);
    const totalPages = getTotalPages();
    if (!Number.isInteger(targetPage) || targetPage < 1 || targetPage > totalPages) return;

    renderTable(targetPage);
});

renderTable(1);
