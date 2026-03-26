function calculateSubtotal (service, sessions) {
    let price;

    switch(service) {
        case "Dental Check-up":
            price = 850;
            break;
        case "Eye Check-up":
            price = 900;
            break;
        case "Physical Exam":
            price = 800;
            break;
        default:
            return "Service not found";
    }

    return price * sessions;
}

function calculateDiscount(total, custType) {
    if (custType === "PWD/Senior") {
        return total * 0.15;
    }
    return 0;
}

function printSummary() {
    let name = document.getElementById("Fullname").value;
    let id = document.getElementById("IDnum").value;
    let service = document.getElementById("Service").value;
    let sessions = document.getElementById("Sessions").value;
    let custType = document.getElementById("custType").value;

    let subtotal = calculateSubtotal(service, sessions);
    let discount = calculateDiscount(subtotal, custType);
    let total = subtotal - discount;

    let serviceLabel = "";

    switch(service) {
        case "Dental Check-up":
            serviceLabel = "Dental Check-up (PHP 850)";
            break;
        case "Eye Check-up":
            serviceLabel = "Eye Check-up (PHP 900)";
            break;
        case "Physical Exam":
            serviceLabel = "Physical Exam (PHP 800)";
            break;
    }

    document.getElementById("result").innerHTML = `
        <h3>APPOINTMENT SUMMARY</h3>
        <p>Name: ${name}</p>
        <p>ID Number: ${id}</p>
        <p>Service: ${serviceLabel}</p>
        <p>Sessions: ${sessions}</p>
        <p>Customer Type: ${custType}</p>
        <p>Subtotal: PHP ${subtotal}</p>
        <p>Discount: PHP ${discount}</p>
        <p>Total: PHP ${total}</p>
    `;

    return false; // prevent page reload
}