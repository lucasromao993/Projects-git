//efeito de esconder formulário de cadastro
<div id="botao-cadastrar">
<button type="button" class="btn btninfo">Não é cadastrado ainda? Cadastre-se</button>
</div>

$(document).ready(function(){
$("#botao-cadastrar").click(function(){
$("#form-cadastrar").slideToggle("slow");
$("#section-login").slideToggle("slow");
$("#botao-cadastrar").hide();
});
})