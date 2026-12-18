/*
    Ser autenticavel significa ter um metodo autenticar()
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
