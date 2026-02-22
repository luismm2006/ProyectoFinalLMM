export interface LoginInputs{
    usuario: string; 
    email: string; 
    password: string;
}
export interface RegisterInputs { 
    usuario: string; 
    email: string; 
    password: string; 
    repeatPassword: string; // solo para validación 
}