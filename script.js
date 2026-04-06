// script.js

let currentLevel = '';
let currentTheme = '';
let exercisesData = {};
let userAnswers = [];

// Charger les exercices depuis exercises.json
fetch('exercises.json')
    .then(response => response.json())
    .then(data => {
        exercisesData = data;
    })
    .catch(error => console.error('Erreur de chargement des exercices :', error));

function showSection(sectionId){
    document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

function selectLevel(level){
    currentLevel = level;
    showSection('exercises');
    renderThemeButtons();
}

function renderThemeButtons(){
    const themeButtonsDiv = document.getElementById('theme-buttons');
    themeButtonsDiv.innerHTML = '<h3>Choisissez un thème :</h3>';
    Object.keys(exercisesData[currentLevel]).forEach(theme => {
        const btn = document.createElement('button');
        btn.innerText = theme.charAt(0).toUpperCase() + theme.slice(1);
        btn.onclick = () => startTheme(theme);
        themeButtonsDiv.appendChild(btn);
    });
}

function startTheme(theme){
    currentTheme = theme;
    userAnswers = [];
    document.getElementById('questions-container').innerHTML = '';
    document.getElementById('theme-title').innerText = `Exercices : ${theme.charAt(0).toUpperCase() + theme.slice(1)}`;

    const exList = exercisesData[currentLevel][currentTheme];
    exList.forEach((ex, index) => {
        const qDiv = document.createElement('div');
        qDiv.classList.add('question');
        qDiv.innerHTML = `<p>${index+1}. ${ex.question}</p>`;
        const optionsDiv = document.createElement('div');
        optionsDiv.classList.add('options');
        ex.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.innerText = opt;
            btn.onclick = () => checkAnswer(index, opt, btn);
            optionsDiv.appendChild(btn);
        });
        qDiv.appendChild(optionsDiv);
        document.getElementById('questions-container').appendChild(qDiv);
    });
}

function checkAnswer(qIndex, selected, btn){
    const ex = exercisesData[currentLevel][currentTheme][qIndex];
    userAnswers[qIndex] = selected;
    Array.from(btn.parentNode.children).forEach(b => b.disabled = true);
    if(selected === ex.answer){
        btn.classList.add('correct');
    } else {
        btn.classList.add('incorrect');
        const explanation = document.createElement('p');
        explanation.style.color = '#ff0000';
        explanation.innerText = `Explication: ${ex.explanation}`;
        btn.parentNode.parentNode.appendChild(explanation);
    }
}

function showStats(){
    const exList = exercisesData[currentLevel][currentTheme];
    let correctCount = 0;

    exList.forEach((ex, i) => {
        if(userAnswers[i] === ex.answer) correctCount++;
    });

    const scorePercent = Math.round((correctCount / exList.length) * 100);

    document.getElementById('score-summary').innerText = `Vous avez ${correctCount} bonnes réponses sur ${exList.length} (${scorePercent}%).`;

    if(scorePercent >= 70){
        document.getElementById('strength').innerText = `Point fort: Vous maîtrisez bien ce thème.`;
        document.getElementById('weakness').innerText = `Point faible: Continue à pratiquer pour atteindre la perfection !`;
    } else {
        document.getElementById('strength').innerText = `Point fort: Quelques réponses correctes.`;
        document.getElementById('weakness').innerText = `Point faible: Revoyez ce thème pour mieux comprendre.`;
    }

    showSection('stats');
}

function restart(){
    showSection('home');
}