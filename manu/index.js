
const inicio = new Date(2023, 8, 7, 23, 30, 0);

function pad(n) { return String(n).padStart(2, '0'); }

function atualizarContador() {
    const agora = new Date();


    let anos = agora.getFullYear() - inicio.getFullYear();
    const inicioAjustadoAno = new Date(inicio);
    inicioAjustadoAno.setFullYear(inicio.getFullYear() + anos);
    if (agora < inicioAjustadoAno) {
        anos--;
        inicioAjustadoAno.setFullYear(inicio.getFullYear() + anos);
    }

    let meses = agora.getMonth() - inicio.getMonth();
    if (meses < 0) meses += 12;
    const inicioAjustado = new Date(inicioAjustadoAno);
    inicioAjustado.setMonth(inicio.getMonth() + meses);
    if (agora < inicioAjustado) {
        meses = (meses - 1 + 12) % 12;
        inicioAjustado.setMonth(inicio.getMonth() + meses);
    }

    let diffMs = agora - inicioAjustado;
    const dias = Math.floor(diffMs / (24 * 60 * 60 * 1000));
    diffMs -= dias * 24 * 60 * 60 * 1000;

    const horas = Math.floor(diffMs / (60 * 60 * 1000));
    diffMs -= horas * 60 * 60 * 1000;

    const minutos = Math.floor(diffMs / (60 * 1000));
    diffMs -= minutos * 60 * 1000;

    const segundos = Math.floor(diffMs / 1000);


    const diasTotais = Math.floor((agora - inicio) / (24 * 60 * 60 * 1000));


    const elDiasTotais = document.getElementById('dias-totais');
    const elYmd = document.getElementById('ymd');
    const elHora = document.getElementById('hora');

    if (elDiasTotais) elDiasTotais.textContent = diasTotais;
    if (elYmd) elYmd.textContent = `${anos} ano(s), ${meses} mês(es), ${dias} dia(s)`;
    if (elHora) elHora.textContent = `${pad(horas)}:${pad(minutos)}:${pad(segundos)}`;
}


atualizarContador();
setInterval(atualizarContador, 1000);
