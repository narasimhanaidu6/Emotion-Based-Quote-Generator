const quotes = {
    happy: [
        { quote: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
        { quote: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
        { quote: "Happiness depends upon ourselves.", author: "Aristotle" }
    ],
    sad: [
        { quote: "Tears come from the heart and not from the brain.", author: "Leonardo da Vinci" },
        { quote: "Every human walks around with a certain kind of sadness.", author: "Brad Pitt" },
        { quote: "Sadness flies away on the wings of time.", author: "Jean de La Fontaine" }
    ],
    motivated: [
        { quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
        { quote: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
        { quote: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" }
    ],
    love: [
        { quote: "Love all, trust a few, do wrong to none.", author: "William Shakespeare" },
        { quote: "Where there is love there is life.", author: "Mahatma Gandhi" },
        { quote: "Love yourself first and everything else falls into line.", author: "Lucille Ball" }
    ]
};

const emotionColors = {
    happy: 'linear-gradient(135deg, #fddb92, #d1fdff)',
    sad: 'linear-gradient(135deg, #89f7fe, #66a6ff)',
    motivated: 'linear-gradient(135deg, #f7971e, #ffd200)',
    love: 'linear-gradient(135deg, #ff9a9e, #fad0c4)'
};

const quoteText = document.querySelector('.quote');
const quoteAuthor = document.querySelector('.author');
const copyBtn = document.getElementById('copy-quote');
const emotionButtons = document.querySelectorAll('.emotion-buttons button');
const body = document.body;

function getRandomQuote(emotion) {
    const emotionQuotes = quotes[emotion];
    const randomIndex = Math.floor(Math.random() * emotionQuotes.length);
    const { quote, author } = emotionQuotes[randomIndex];
    quoteText.textContent = `"${quote}"`;
    quoteAuthor.textContent = `- ${author}`;
    body.style.background = emotionColors[emotion];
}

function copyQuote() {
    const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(text).then(() => {
        alert('Quote copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy text!');
    });
}

emotionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const emotion = button.dataset.emotion;
        getRandomQuote(emotion);
    });
});

copyBtn.addEventListener('click', copyQuote);