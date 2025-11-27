
let companies = [
    {
        "id": 4,
        "companyName": "Tokyo Traders",
        "contactName": "Yoshi Nagase",
        "contactTitle": "Marketing Manager",
        "photoUrl": "Images/tokyo-traders.jpg"
    },
    {
        "id": 5,
        "companyName": "Cooperativa de Quesos 'Las Cabras'",
        "contactName": "Antonio del Valle Saavedra",
        "contactTitle": "Export Administrator",
        "photoUrl": "Images/Cooperativa de Quesos 'Las Cabras.jpg"
    },
    {
        "id": 6,
        "companyName": "Mayumi's",
        "contactName": "Mayumi Ohno",
        "contactTitle": "Marketing Representative",
        "photoUrl": "Images/Mayumi's.jpg"
    },
    {
        "id": 7,
        "companyName": "Pavlova Ltd.",
        "contactName": "Ian Devling",
        "contactTitle": "Marketing Manager",
        "photoUrl": "Images/Pavlova_dessert.jpg"
    },
    {
        "id": 8,
        "companyName": "Specialty Biscuits Ltd.",
        "contactName": "Peter Wilson",
        "contactTitle": "Sales Representative",
        "photoUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt9JGgJsdmdrCneGRCDhfDYZo_FX91CI0uHA&s"
    },
    {
        "id": 9,
        "companyName": "PB Knäckebröd AB",
        "contactName": "Lars Peterson",
        "contactTitle": "Sales Agent",
        "photoUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1x9XZFMtf-dowIsr84VM4-o81gKIPN0x2EA&s"
    },
    {
        "id": 10,
        "companyName": "Refrescos Americanas LTDA",
        "contactName": "Carlos Diaz",
        "contactTitle": "Marketing Manager",
        "photoUrl": "https://superdokan.com/cdn/shop/files/Untitleddesign_2_8.jpg?v=1691411411"
    }
];

let wrapper = document.querySelector("#cards-and-photos-wrapper");

for (let i = 0; i < companies.length; i++) {
    
    let company = companies[i];

    wrapper.innerHTML += `
        <div class="col-12 col-md-4 mb-4">
            <div class="card h-100 shadow-sm">
                
                <img 
                    src="${company.photoUrl}" 
                    class="card-img-top" 
                    alt="Photo of representer"
                    style="height: 180px; object-fit: cover;"
                >
                <div class="card-body">
                    <h5 class="card-title text-primary">${company.companyName}</h5>
                    <h6 class="card-subtitle mb-2 text-muted">ID: ${company.id}</h6>
                    <p class="card-text">
                        <b>Contact:</b> ${company.contactName} <br>
                        <b>Job:</b> ${company.contactTitle}
                    </p>
                </div>
            </div>
        </div>
    `;
}