const profileCard = document.getElementById('profileCard');
const profileName = document.getElementById('profileName');
const profileRole = document.getElementById('profileRole');

const updateNameBtn = document.getElementById('updateNameBtn');
const updateRoleBtn = document.getElementById('updateRoleBtn');
const toggleStatusBtn = document.getElementById('toggleStatusBtn');

const profileImage = document.getElementById('profileImage');
const changeImageBtn = document.getElementById('changeImageBtn');

updateNameBtn.addEventListener('click', () => {
    const newName = prompt('Enter a new name:', profileName.textContent);

    if (newName !== null && newName.trim() !== '') {
        profileName.textContent = newName;
    }
});

updateRoleBtn.addEventListener('click', () => {
    const newRole = prompt('Enter a new role:', profileRole.textContent);

    if (newRole !== null && newRole.trim() !== '') {
        profileRole.textContent = newRole;
    }
});

toggleStatusBtn.addEventListener('click', () => {
    profileCard.classList.toggle('active-status');
});

changeImageBtn.addEventListener('click', () => {
    const newImageUrl = prompt('Enter a new image URL:', profileImage.src);

    if (newImageUrl !== null && newImageUrl.trim() !== '') {
        profileImage.src = newImageUrl;
    }
});