const dob = document.getElementById("dob");
const btn = document.getElementById("calculateBtn");
const themeBtn = document.getElementById("themeBtn");

let birthDate = null;
let timer = null;

btn.addEventListener("click", () => {
    if (!dob.value) {
        alert("Please select your Date of Birth.");
        return;
    }

    birthDate = new Date(dob.value);

    calculateAge();

    if (timer) clearInterval(timer);

    timer = setInterval(calculateAge, 1000);
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function calculateAge() {

    const now = new Date();

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    const diff = now - birthDate;

    const totalDays = Math.floor(diff / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = Math.floor(diff / 3600000);
    const totalMinutes = Math.floor(diff / 60000);
    const totalSeconds = Math.floor(diff / 1000);

    document.getElementById("totalDays").textContent = totalDays;
    document.getElementById("totalWeeks").textContent = totalWeeks;
    document.getElementById("totalHours").textContent = totalHours;
    document.getElementById("totalMinutes").textContent = totalMinutes;
    document.getElementById("totalSeconds").textContent = totalSeconds;

    const weekdays = [
        "Sunday","Monday","Tuesday",
        "Wednesday","Thursday","Friday","Saturday"
    ];

    document.getElementById("birthDay").textContent =
        weekdays[birthDate.getDay()];

    document.getElementById("zodiac").textContent =
        getZodiac(birthDate.getDate(), birthDate.getMonth() + 1);

    let nextBirthday = new Date(
        now.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (nextBirthday < now) {
        nextBirthday.setFullYear(now.getFullYear() + 1);
    }

    const left = Math.ceil((nextBirthday - now) / 86400000);

    document.getElementById("birthdayLeft").textContent =
        left + " days left";

    document.getElementById("liveAge").textContent =
        years + " Years " +
        months + " Months " +
        days + " Days";
}

function getZodiac(day, month) {

    if ((month==1&&day>=20)||(month==2&&day<=18)) return "Aquarius";
    if ((month==2&&day>=19)||(month==3&&day<=20)) return "Pisces";
    if ((month==3&&day>=21)||(month==4&&day<=19)) return "Aries";
    if ((month==4&&day>=20)||(month==5&&day<=20)) return "Taurus";
    if ((month==5&&day>=21)||(month==6&&day<=20)) return "Gemini";
    if ((month==6&&day>=21)||(month==7&&day<=22)) return "Cancer";
    if ((month==7&&day>=23)||(month==8&&day<=22)) return "Leo";
    if ((month==8&&day>=23)||(month==9&&day<=22)) return "Virgo";
    if ((month==9&&day>=23)||(month==10&&day<=22)) return "Libra";
    if ((month==10&&day>=23)||(month==11&&day<=21)) return "Scorpio";
    if ((month==11&&day>=22)||(month==12&&day<=21)) return "Sagittarius";

    return "Capricorn";
}

document.getElementById("copyBtn").onclick = () => {

    const text =
`Age: ${document.getElementById("years").textContent} Years
${document.getElementById("months").textContent} Months
${document.getElementById("days").textContent} Days`;

    navigator.clipboard.writeText(text);

    alert("Result copied.");
};

document.getElementById("shareBtn").onclick = async () => {

    if (navigator.share) {

        await navigator.share({
            title: "Age Calculator",
            text: "Check my age using this calculator."
        });

    } else {

        alert("Sharing not supported on this device.");
    }
};
