const yesButton = document.querySelector('.yes');
const noButton = document.querySelector('.no');
const questionDiv = document.querySelector('.question');
const gif = document.querySelector('.gif');
const noText = document.querySelector('.no-text');

const hideQuestionAndShowGif = () => {
    questionDiv.style.display = 'none';
    gif.style.display = 'flex';
};

yesButton.addEventListener('click', hideQuestionAndShowGif);

noButton.addEventListener('click', () => {
    noButton.style.display = 'none';
    noText.style.display = 'block';
    noText.textContent = 'ჰო არააა, უი, სხვა ვარიანტი ამასობაში აღარ ყოფილააა';
});