function delay(seconds) {
  return new Promise(resolve => {
    setTimeout(resolve, seconds * 1000);
  });
}

function randomTime() {
  return Math.floor(Math.random() * 7) + 1;
}

async function hack() {
  const output = document.getElementById("output");

  const messages = [
    "Initializing Hacking",
    "Reading your files",
    "Password files detected",
    "Sending all passwords and personal files to server",
    "Cleaning up"
  ];

  for (let msg of messages) {
    let p = document.createElement("p");
    p.innerHTML = msg + "<span class='dots'></span>";
    output.appendChild(p);

    await delay(randomTime());
  }
}

hack();
