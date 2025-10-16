const params = new Proxy(new URLSearchParams(window.location.search), {
    get: (searchParams, prop) => searchParams.get(prop)
});


const paginationTabs = document.querySelector('.pagination');
const offset = 10;
let page = 1;
let objects;

if(params.departmentId){
    departmentFetch(params.departmentId);
    document.getElementById('title').innerText += ' ' + params.departmentName;
} else{
    searchFetch(params.searchItem);
    document.getElementById('title').innerText += ' ' + params.searchItem;
}


function pagination(activePage){
    page = activePage;
    document.getElementById('cards').innerHTML = "";

    const start = (page - 1)*offset;
    const end = page*offset;

    const maxPage = objects.length % offset ? Math.ceil(objects.length / offset) : objects.length / offset;
    
    for(let i = start; i < end && i < objects.length; i++){
        fetchObject(objects[i]);
    }
    fillPaginationTabs(maxPage);
}

function fillPaginationTabs(maxPage){
    paginationTabs.innerHTML = "";
    let pagTabs = 5;
    
    if(page > 1){
        paginationTabs.innerHTML += `<button class="paginationBtn" onclick="pagination(${page-1})"><i class="fa-solid fa-chevron-left"></i></button>`;
    }

    let startPage = Math.max(1, page - 2);
    let endPage = Math.min(startPage + 4, maxPage);
    if (endPage - startPage < 4) {
        startPage = Math.max(1, endPage - 4);
    }

    for(let i = startPage; i <= endPage; i++){
        let paginationTab ;
        if(i === page){
            paginationTab = `<button class="paginationBtn activeBtn">${i}</button>`;
        } else{
            paginationTab = `<button class="paginationBtn" onclick="pagination(${i})">${i}</button>`;
        }
        paginationTabs.innerHTML += paginationTab;
    }
    
    if(page < maxPage){
        paginationTabs.innerHTML += `<button class="paginationBtn" onclick="pagination(${page+1})"><i class="fa-solid fa-chevron-right"></i></button>`;
    }
}

function departmentFetch(depId){
    fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=${depId}`)
        .then(response => response.json())
        .then(json_resp => {
            objects = json_resp.objectIDs;
            document.querySelector('.leading').innerText = `Showing ${objects.length} results`;
            /*for(let i = 0; i < 12; i++){
                fetchObject(objects[i]);
            }*/
            pagination(1);
        });
}

function searchFetch(item){
    fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?q=${item.replace(' ', ',')}`)
    .then(response => response.json())
    .then(json_resp => {
        objects = json_resp.objectIDs;
        if(objects === null){
            document.querySelector('.leading').innerText = `We don't have results for ${item}`;
            return;
        }
        document.querySelector('.leading').innerText = `Showing ${objects.length} results for ${item}`;
            /*for(let i = 0; i < 12; i++){
                fetchObject(objects[i]);
            }*/
            pagination(1);
    });
}

function fetchObject(objectID){
    fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`)
        .then(response => response.json())
        .then(json_resp => {
            console.log(json_resp);

            let card_html = `<div class="grid-card">
                    <div class="card-img">
                        <a href="museumPiece.html?objectId=${json_resp.objectID}">
                        <img src=
                        "${json_resp.primaryImageSmall ? json_resp.primaryImageSmall : 'img/no-image.jpg'}" alt=""></a>
                    </div>
                    <div class="card-info">
                        <a href="museumPiece.html?objectId=${json_resp.objectID}">
                            <h3 class="card-name">${json_resp.title ? json_resp.title : '-'}</h3>
                        </a>
                        <p class="card-author">
                            ${json_resp.artistDisplayName ? json_resp.artistDisplayName : '-'}
                        </p>
                        <p class="card-year">${json_resp.objectDate}</p>
                    </div>
                </div>`;

            document.getElementById('cards').innerHTML += card_html;
        });
}
