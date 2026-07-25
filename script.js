//color changing background 
const projectTitles = document.querySelectorAll('.project-title');
const portfolioSection = document.querySelector('#portfolio .container');

const colors = ['#deebf7', '#9ecae1', '#4292c6', '#c6dbef'];

let colorIndex = 0;

projectTitles.forEach(title => {
  title.addEventListener('click', function () {
    portfolioSection.style.backgroundColor = colors[colorIndex];

    colorIndex++;

    if (colorIndex >= colors.length){
        colorIndex = 0;
    }
  });
});


//success message in contact me
const contactMe = document.getElementById('contactMe');

contactMe.addEventListener('submit', function (e) {
  e.preventDefault();

  const successMessage = document.getElementById('successMessage');
  successMessage.textContent = 'Successfully submitted, thank you !!';
  successMessage.classList.add('success-message', 'show');

  contactMe.reset();

  setTimeout(function () {
    successMessage.classList.remove('show');
  }, 3000);
});