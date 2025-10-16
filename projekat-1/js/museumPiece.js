const params = new Proxy(new URLSearchParams(window.location.search), {
    get: (searchParams, prop) => searchParams.get(prop)
});

const cont = document.querySelector('.container');
cont.innerHTML = "";
fetchObject(params.objectId);

function fetchObject(objectID){
    fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`)
        .then(response => response.json())
        .then(json_resp => {
            console.log(json_resp);

            let museumPiece = `<div class="product-information">
                <h1>${json_resp.title}</h1>
                <p class="author"><a href="#">${json_resp.artistDisplayName ? json_resp.artistDisplayName : '-'}</a> ${json_resp.artistNationality ? json_resp.artistNationality : '-'}</p>
                <p class="product-year">${json_resp.period ? json_resp.period : '-'}</p>
                <p class="product-location"><i class="fa-solid fa-location-dot"></i> On view at The Met Fifth Avenue in <a href="#">Gallery 903</a></p>
            </div>
            <div class="product-image">
                <img src="${json_resp.primaryImage ? json_resp.primaryImage : 'img/no-image.jpg'}" alt="">
            </div>`;

            cont.innerHTML += museumPiece;
        });
}