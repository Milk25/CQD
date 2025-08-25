const request = ['Reply', 'Examined', 'Show', 'Image', 'Delete'];
const container = document.getElementById('buttons');
const output = document.getElementById('output');

request.forEach(option => {
  const btn = document.createElement('button');
  btn.textContent = option;

  btn.addEventListener('click', () => {
    let message = "";

    if (option === "Reply") {
      message = "📩 You have 2 new messages:<br>- Hi there!<br>- Don’t forget the meeting.";
    } else if (option === "Examined") {
      message = "🔍 System Check Completed:<br>Status: ✅ All good.";
    } else if (option === "Show") {
      message = "📊 Your tasks:<br>1. Finish project<br>2. Review code<br>3. Send email update";
    } else if (option === "Image") {
      message = "🖼️ Here’s an image:<br><img src='https://t4.ftcdn.net/jpg/15/04/56/37/240_F_1504563795_dPeT8qflYpzNp3NZDcaztksNiVlUSJFd.jpg' alt='Cute fish'>";
    } else if (option === "Delete") {
      message = "🗑️ Last task deleted.";
    }

    output.innerHTML = message; // show result in page
    console.log(message);       // also log it
  });

  container.appendChild(btn);
});

