const formulario=document.querySelector('form');
const valorConta=document.querySelector('#valortconta');
const quantPessoas=document.querySelector('#quantidade');
const gorjeta=document.querySelector('#pordagorjeta');
const totalGorjeta=document.querySelector('#valoresGorje');
const valorPorpessoa=document.querySelector('#valorPorpessoa');





    formulario.addEventListener('submit',function(event){
        event.preventDefault();
        const conta= Number(valorConta.value);
        const pessoa= Number(quantPessoas.value);
        const gor=Number(gorjeta.value);
        if(conta<=0||pessoa<1 ){
            alert("Campos precisam ser preenchidos(valor acima de 0)");
            return;
        }
        const valorGorjeta=conta * gor;
        const totalFinal=conta+valorGorjeta;
        const valorPessoa=totalFinal / pessoa;

        totalGorjeta.textContent=`Valor total da Gorjeta R$:${totalFinal.toFixed(2)}`;
        valorPorpessoa.textContent=`Valor por pessoa R$:${valorPessoa.toFixed(2)}`;

       
    })




 
