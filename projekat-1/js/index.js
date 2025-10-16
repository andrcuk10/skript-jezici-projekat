const collapse = document.querySelector('.navbar-collapse');
const toggler = document.querySelector('.navbar-toggler');
const dropdown = document.querySelector('.dropdown-menu');
const dropdownLink = document.querySelector('.relative');
let displayNav = true;
let displayDrop = true;

toggler.addEventListener('click', () => {
    if(displayNav){
        collapse.style.display = 'block';
    } else{
        collapse.style.display = 'none';
    }
    displayNav = !displayNav;
});

dropdownLink.addEventListener('click', () => {
    if(displayDrop){
        dropdown.style.display = 'block';
    } else{
        dropdown.style.display = 'none';
    }
    displayDrop = !displayDrop;
});

function bodyLoaded(){
    loadDepartments();
}

function loadDepartments(){
    fetch('https://collectionapi.metmuseum.org/public/collection/v1/departments')
    .then(response => response.json())
    .then(json_resp => {
        const departments = json_resp.departments;
        departments.forEach(department => {

            let departmentLink = `<li>
                            <a href="search.html?departmentId=${department.departmentId}&departmentName=${department.displayName}" class="dropdown-item">
                            ${department.displayName}
                            </a>
                        </li>`;
            
            document.getElementById('dropdown').innerHTML += departmentLink;
        });
    });
}