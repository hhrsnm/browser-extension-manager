// Fetch extension data from localStorage or JSON file
async function loadExtensionList(){
    const extensionData = localStorage.getItem('extensions');
    if(extensionData){
        return JSON.parse(extensionData);
    }
    else {
        try {
            const response = await fetch('./assets/data/data.json');
            if(!response.ok) throw new Error('Could not fetch extension data');
            const data = await response.json();
            localStorage.setItem('extensions', JSON.stringify(data));
            return data;
        } catch (error) {
            throw error;
        }
    }
}

// Update extension data in localStorage
function updateExtensionList(extensionName, action) {
    const extensionData = JSON.parse(localStorage.getItem('extensions')) || [];
    if (action === 'remove') {
        const updatedData = extensionData.filter(ext => ext.name !== extensionName);
        localStorage.setItem('extensions', JSON.stringify(updatedData));
        const extensionCard = document.querySelector(`main > div:has(input[id="${extensionName}-btn"])`);
        extensionCard.remove();
    }
    else if (action === 'toggle') {
        const indexToUpdate = extensionData.findIndex(ext => ext.name === extensionName);
        if(indexToUpdate === -1) return;
        extensionData[indexToUpdate].isActive = !extensionData[indexToUpdate].isActive;
        localStorage.setItem('extensions', JSON.stringify(extensionData));
    }
}

// Display all extensions on the page
function displayAllExtensions(data) {
    const extensionList = document.querySelector('main');
    data.forEach(extension => {
        const card = document.createElement('div');
        card.className = 'grid grid-rows-[1fr_auto] gap-4 h-50 p-5 bg-(--color-neutral-0) border-2 border-(--color-neutral-200) rounded-2xl shadow-xs w-full dark:bg-(--color-neutral-800) dark:border-(--color-neutral-600)';
        card.innerHTML = `
            <div class="grid grid-cols-[auto_1fr] gap-4">
                <div class="icon w-full h-auto self-start">
                    <img class="w-full h-full object-cover" src="${extension.logo}" alt="">
                </div>
                <div class="grid grid-rows-[auto_1fr]">
                    <h4 class="name text-xl font-bold">${extension.name}</h4>
                    <p>${extension.description}</p>
                </div>
            </div>
            <div class="flex justify-between items-center">
                <button onClick="openRemoveDialog('${extension.name}')" class="font-medium cursor-pointer hover:bg-(--color-red-700) hover:text-(--color-neutral-0)! hover:border-(--color-red-700) dark:hover:bg-(--color-red-400) dark:hover:text-(--color-neutral-900)! dark:hover:border-(--color-red-400) border-2 border-(--color-neutral-300) dark:border-(--color-neutral-600) rounded-full py-2 px-3 focus:bg-(--color-neutral-100) dark:focus:bg-(--color-neutral-600) focus:border-(--color-neutral-0) dark:focus:border-(--color-neutral-900) focus:outline-2 focus:outline-(--color-red-700) dark:focus:outline-(--color-red-400)!">
                    Remove
                </button>

                <label for="${extension.name}-btn" class="switch relative inline-block w-10 h-6 rounded-full cursor-pointer hover:opacity-80 dark:hover:opacity-100 border-2 border-transparent focus-within:outline-2 focus-within:outline-(--color-red-700) dark:focus-within:outline-(--color-red-400)!">
                    <input class="appearance-none w-0 h-0 outline-0" type="checkbox" onClick="updateExtensionList('${extension.name}', 'toggle')" id="${extension.name}-btn" aria-label="Enable/disable extension" ${extension.isActive ? 'checked' : ''}>
                    <span class="slider bg-(--color-neutral-300) dark:bg-(--color-neutral-600) rounded-full before:h-4 before:rounded-full"></span>
                </label>
            </div>`;
        extensionList.appendChild(card);
    });
}

function filterExtensionList(status=null){
    const extensionCards = document.querySelectorAll('main > div');
    extensionCards.forEach(card => {
        const checkbox = card.querySelector('input[type="checkbox"]');
        if(status === 'active'){
            if(!checkbox.checked){
                card.classList.add('hidden');
            }
            else {
                card.classList.remove('hidden');
            }
        }
        else if(status === 'inactive'){
            if(checkbox.checked){
                card.classList.add('hidden');
            }
            else {
                card.classList.remove('hidden');
            }
        }
        else if(!status) {
            card.classList.remove('hidden');
        }
    });
}

//Open Remove Dialog Function
function openRemoveDialog(extensionName) {
    const dialogPop = document.querySelector('.remove-dialog');
    const confirmBtn = document.querySelector('.confirm-remove-btn');

    //prevent body from scrolling
    document.body.classList.add('overflow-hidden');

    confirmBtn.onclick = function() {
        updateExtensionList(extensionName, 'remove');
        closeRemoveDialog();
    }
    dialogPop.showModal();
}

//Close Remove Dialog Function
function closeRemoveDialog() {
    document.body.classList.remove('overflow-hidden');
    document.querySelector('.remove-dialog').close();
}

//Theme toggle
function loadTheme(){
    //Check for saved preference
    const isDarkMode = localStorage.getItem('darkMode');
    if(isDarkMode === null){
        localStorage.setItem('darkMode', 'false');
    }
    else if(isDarkMode === 'true'){
        document.documentElement.classList.add('dark');
        document.querySelector('#theme-icon').src = 'assets/images/icon-sun.svg';
    }
    else {
        document.documentElement.classList.remove('dark');
        document.querySelector('#theme-icon').src = 'assets/images/icon-moon.svg';
    }
}

function toggleTheme(){
    const isDarkMode = localStorage.getItem('darkMode');
    if(isDarkMode === 'true'){
        localStorage.setItem('darkMode', 'false');
        document.documentElement.classList.remove('dark');
        document.querySelector('#theme-icon').src = 'assets/images/icon-moon.svg';
    }
    else {
        localStorage.setItem('darkMode', 'true');
        document.documentElement.classList.add('dark');
        document.querySelector('#theme-icon').src = 'assets/images/icon-sun.svg';
    }
}
//Load Theme Preference
loadTheme();

//Main
document.addEventListener('DOMContentLoaded', ()=> {
    // Load Extension List
    loadExtensionList()
    .then(extensions => {
        displayAllExtensions(extensions);
    })
    .catch(error => {
        console.warn(error);
    });
});
