const btn = document.querySelector('.btn');
let alert = document.querySelector('.alert-message');
let logList = document.querySelector('.log-list');
let startTime;
let interval;

let minutesToChangeMassagist = 1;
let minutesToApplyAdrenaline = 2;

btn.addEventListener('click', () => {
    if (btn.classList.contains('active') && !btn.classList.contains('alert')){          // Se tá ativo e não está em alerta     => DESATIVA
        deactivate();
    } else if (!btn.classList.contains('active') && !btn.classList.contains('alert')){  // Se não tá ativo e não está em alerta => ATIVA
        activate();
    } else if (btn.classList.contains('active') && btn.classList.contains('alert')){    // Se tá ativo e em alerta              => RESETA A COR
        resetColor();
    }
})


function activate(){
    const btnTitle = document.querySelector('.btn-title');
    const timer = document.querySelector('.timer');
    btn.classList.add('active');

    btn.style.setProperty('--main-color', '#40c057');
    btn.style.setProperty('--pulse-color', '#69db7c');
    document.body.style.backgroundColor = '#b2f2bb';

    btnTitle.style.display = 'none';
    timer.style.display = 'block';
    document.querySelector('.subtitle').style.display = 'block';

    startTimer();
    console.log('Active state');


}

function deactivate(){
    const btnTitle = document.querySelector('.btn-title');
    const timer = document.querySelector('.timer');
    btn.classList.remove('active');

    btn.style.setProperty('--main-color', '#fa5252');
    btn.style.setProperty('--pulse-color', '#ff8787');
    document.body.style.backgroundColor = '#ff9e9e';

    btnTitle.style.display = 'block';
    timer.style.display = 'none';
    document.querySelector('.subtitle').style.display = 'none';

    console.log('Idle state');

    let logItem = document.createElement('li');
    logItem.textContent = `RCP Finalizado às ${new Date().toLocaleTimeString()}`;

    logList.appendChild(logItem);
}


function startTimer(){
    clearInterval(interval);

    let minute = document.querySelector('.minutes');
    let second = document.querySelector('.seconds');
    let millisecond = document.querySelector('.milliseconds');   
    startTime = Date.now();

    interval = setInterval(() => {
        const elapsed = Date.now() - startTime;

        const milliseconds = elapsed % 1000;
        const seconds = Math.floor(elapsed / 1000) % 60;
        const minutes = Math.floor(elapsed / 60000);

        minute.textContent = String(minutes).padStart(2, '0');
        second.textContent = String(seconds).padStart(2, '0');
        millisecond.textContent = String(milliseconds).padStart(3, '0');

        if(minutes === minutesToChangeMassagist && seconds === 0){
            minutesToChangeMassagist += 2;
            changeMassagist();
        }
        
        if(minutes === minutesToApplyAdrenaline && seconds === 0){
            minutesToApplyAdrenaline += 2;
            applyAdrenaline();
        }
    }, 1);

    let logItem = document.createElement('li');
    logItem.textContent = `RCP Iniciado às ${new Date().toLocaleTimeString()}`;

    logList.appendChild(logItem);
    

}

function changeMassagist(){
    btn.style.setProperty('--main-color', '#228be6');
    btn.style.setProperty('--pulse-color', '#4dabf7');
    document.body.style.backgroundColor = '#a5d8ff';
    
    btn.classList.add('alert');

    document.querySelector('.subtitle').style.display = 'none';
    document.querySelector('.btn-alert').textContent = 'Clique para confirmar';
    document.querySelector('.timer').style.display = 'none';
    

    alert.textContent = 'Troque o Massagista!';
    alert.style.display = 'block';
    alert.style.color = '#ffb9b9';

    console.log('change massagist');

    let logItem = document.createElement('li');
    logItem.textContent = `Troca de massagista às ${new Date().toLocaleTimeString()}`;

    logList.appendChild(logItem);
}

function applyAdrenaline(){
    btn.style.setProperty('--main-color', '#fab005');
    btn.style.setProperty('--pulse-color', '#ffd43b');
    document.body.style.backgroundColor = '#ffec99';

    btn.classList.add('alert');

    document.querySelector('.subtitle').style.display = 'none';
    document.querySelector('.btn-alert').textContent = 'Clique para confirmar';
    document.querySelector('.timer').style.display = 'none';
    
    alert.textContent = 'Aplique a adrenalina!';
    alert.style.display = 'block';
    alert.style.color = '#ffb9b9';

    console.log('apply adrenaline');

    let logItem = document.createElement('li');
    logItem.textContent = `Adrenalina aplicada às ${new Date().toLocaleTimeString()}`;

    logList.appendChild(logItem);
}

function resetColor(){
    btn.style.setProperty('--main-color', '#40c057');
    btn.style.setProperty('--pulse-color', '#69db7c');
    document.body.style.backgroundColor = '#b2f2bb';  

    btn.classList.remove('alert');

    document.querySelector('.subtitle').style.display = 'block';
    document.querySelector('.btn-alert').textContent = '';
    document.querySelector('.timer').style.display = 'block';

    alert.style.display = 'none';
}

// Download log functionality
const downloadBtn = document.querySelector('.download-btn');
downloadBtn.addEventListener('click', () => {
    const logItems = Array.from(logList.children).map(li => li.textContent);
    const logText = logItems.join('\n');
    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rcp_log.txt';
    a.click();
    URL.revokeObjectURL(url);
});

// Reset log functionality
const resetBtn = document.querySelector('.reset-btn');
resetBtn.addEventListener('click', () => {
    logList.innerHTML = '';
});