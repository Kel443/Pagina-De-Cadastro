const BtnSubmit1 = document.getElementById('BtnSubmit');
let Nome1 = document.getElementById('Nome');
let Sobrenome1 = document.getElementById('Sobrenome');
let Email1 = document.getElementById('email');
let AlertaErro1 = document.getElementById('AlertaErro');
let AlertaErrosobre1 = document.getElementById('AlertaErrosobre');
let AlertaEmail1 = document.getElementById('AlertaEmail');
let ConsultaGeral1 = document.getElementById('ConsultaGeral');
let suporte1 = document.getElementById('suporte');
let btnRadio1 = document.getElementById('btnRadio1');
let btnRadio2 = document.getElementById('btnRadio2');
let AlertaErroRdio1 = document.getElementById('AlertaErroRdio');
let Textare1 = document.getElementById('Textare');
let textareErro1 = document.getElementById('textareErro');
let AlertaConcorda1 = document.getElementById('AlertaConcorda');

BtnSubmit1.addEventListener('click', (event) => {
  event.preventDefault();
  let nome = Nome1.value;
  let sobrenome = Sobrenome1.value;
  let email = Email1.value;
  let ConsultaGeral = ConsultaGeral1.value
  let suporte = suporte1.value;
  let Textare = Textare1.value;

  if(nome === ''){
    AlertaErro1.style.display = 'block';
    Nome1.style.border = '1px solid #d73c3c';
  }else{
    AlertaErro1.style.display = 'none';
    Nome1.style.border = '1px solid #0c7d69';
  };
    if( sobrenome === ''){
      AlertaErrosobre1.style.display = 'block';
      Sobrenome1.style.border = '1px solid #d73c3c';
    }else{
      AlertaErrosobre1.style.display = 'none';
      Sobrenome1.style.border = '1px solid #0c7d69';
    };
      if( email === ''){
      AlertaEmail1.style.display = 'block';
      Email1.style.border = '1px solid #d73c3c';
      }else{
        AlertaEmail1.style.display = 'none';
        Email1.style.border = '1px solid #0c7d69';
      };
        if(ConsultaGeral1.checked){
          AlertaErroRdio1.style.display = 'none';
          btnRadio1.style.border = '1px solid #0c7d69';
          btnRadio2.style.border = '1px solid #00000025';
        }else if(suporte1.checked){
          AlertaErroRdio1.style.display = 'none';
          btnRadio2.style.border = '1px solid #0c7d69';
          btnRadio1.style.border = '1px solid #00000025';
        }else{
          AlertaErroRdio1.style.display = 'block';
        }
          if(Textare === ''){
            Textare1.style.border = '1px solid #d73c3c';
            textareErro1.style.display = 'block';
          }else{
            textareErro1.style.display = 'none';
            Textare1.style.border = '1px solid #0c7d69';

          }

          if(MSG.checked){
            AlertaConcorda1.style.display = 'none';
          }else{
            AlertaConcorda1.style.display = 'block';
          }
      
});