/*
    Ser autenticavel significa ter um metodo autenticar()
*/ 

/*
    Ducky type - "Não me interessa o tipo do obj, se ele anda como um pato e emite som de pato ele é um pato."
*/ 

export class SistemaAutenticacao {
    /*
        'static' metodo é uma keyword permite chamar o metodo sem criar uma instancia
    */ 
    static login(autenticavel, senha){
        if (SistemaAutenticacao.ehAutenticavel(autenticavel)) {
            return autenticavel.autenticar(senha);
        }
        return false;
    }
    
    static ehAutenticavel(autenticavel){
        return "autenticar" in autenticavel && autenticavel.autenticar instanceof Function
    }
};
