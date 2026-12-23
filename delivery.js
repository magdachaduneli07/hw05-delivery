// delivery.js - პროგრამა ითვლის შეკვეთის მიტანის საფასურს

// Rules:
// წევრებისთვის მიტანა უფასოა.
// ასევე უფასოა 50 ლარის ან მეტი შეკვეთისთვის.
// სხვა შემთხვევაში მიტანა ღირს 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 120;
const distanceKm = 6;
const isMember = true;

// calculation
const deliveryFree = 3 + 0.5 * distanceKm;

// decision
let isFreeDelivery;
if (isMember || orderTotal >= 50) {
    isFreeDelivery = true;
} else {
    isFreeDelivery = false;
}
//result 
switch (isFreeDelivery) { 
    case true:
        console.log(`შეკვეთის თანხაა ${orderTotal} ლარი მიტანა უფასოა`);
        break;
    case false:
        console.log(`შეკვეთის თანხაა ${orderTotal} ლარი. ჯამში გადასახდელია ${orderTotal + deliveryFree} ლარი`);
        break;
}