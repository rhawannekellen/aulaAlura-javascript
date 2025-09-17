// Criação do parágrafo com a data function gerarDiaDaSemana() {
function gerarDiaDaSemana() {
    const agora = new Date();
    const diaDaSemana = agora.toLocaleDateString("pt-BR", { weekday: "long" });
    const dataFormatada = agora.toLocaleDateString("pt-BR");
    const horaFormatada = agora.toLocaleTimeString("pt-BR", {
        hour: '2-digit',
        minute: '2-digit'
    });

    const dataCompleta = `${diaDaSemana.charAt(0).toUpperCase() + diaDaSemana.slice(1)} (${dataFormatada}) às ${horaFormatada}`;
    return dataCompleta;
}

export default gerarDiaDaSemana;