let n = prompt("Enter your name : ")
let fruits = prompt("Enter your favorite fruit : ")

switch(fruits){
    case "Mango":
        document.write(`Hi, ${n}! </br>${fruits}, clears the skin.`);
        break;
    case "Banana":
        document.write(`Hi, ${n}!</br> ${fruits}, Maintain heart health.`);
        break;
    case "Jackfruit":
        document.write(`Hi, ${n}! </br>${fruits}, Boosts energy.`);
        break;
    case "Apple":
        document.write(`Hi, ${n}!</br> ${fruits}, Improves digestion.`);
        break;
    case "Orange":
        document.write(`Hi, ${n}! </br>${fruits}, Help regulate your heartbeat.`);
        break;
    case "Grapes":
        document.write(`Hi, ${n}! </br>${fruits}, Prevent cancer.`);
        break;
    case "Pineapple":
        document.write(`Hi, ${n}!</br> ${fruits}, Improves eyesight.`);
        break;
    case "Coconut":
        document.write(`Hi, ${n}! </br>${fruits}, Maintains body mass.`);
        break;
    case "Papaye":
        document.write(`Hi, ${n}! </br>${fruits}, Nourishes hair.`);
        break;
    case "Watermelon":
        document.write(`Hi, ${n}! </br>${fruits}, Gives instant energy.`);
        break;
    case "Strawberry":
        document.write(`Hi, ${n}!</br> ${fruits}, Maintains blood Pressure.`);
        break;
    case "Kiwi":
        document.write(`Hi, ${n}!</br> ${fruits}, Excellent source of vitamin C.`);
        break;
    case "Cherry":
        document.write(`Hi, ${n}! </br>${fruits}, Full of vitamin A.`);
        break;
    default:
        document.write("Sorry ! this is not a fruit ?");  
}

month.innerHTML = date;
