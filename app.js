const showTime = () => {
  let date = new Date();
  console.log(date);

  let weekday = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let months = [
    "January",
    "Febyurary",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  let session = "AM";
  let dayOfWeek = weekday[date.getDay()];
  let dayOfMonths = date.getDate();

  if (h === 0) {
    h = 12;
  }
  if (h > 12) {
    h = h - 12;
    session = "PM";
  }
  let time = h + ":" + m + ":" + s + "" + session;
  document.querySelector(".clock").innerText = time;
  document.querySelector(".clock").textContent = time;
  document.querySelector(".day").innerHTML =
    months[date.getMonth()] + " " + dayOfMonths + "," + date.getFullYear();
  document.querySelector(".dayOfWeek").innerHTML = dayOfWeek;
  setTimeout(showTime, 1000);
};

showTime();
