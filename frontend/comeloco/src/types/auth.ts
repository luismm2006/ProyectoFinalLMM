export interface LoginInputs{
    username: string; 
    email: string; 
    password: string;
}
export interface RegisterInputs { 
    username: string; 
    email: string; 
    password: string; 
    repeatPassword: string; 
}



export interface RegisterResponse {
  id: number;
  username: string;
  email: string;
  rol: string;
  points: number;
}

export interface LoginResponse{
  token : string;
}
export interface JwtPayload {
  id: number;
  username: string;
  email: string;
  role: string;
  points : number;
  exp: number;
  iat: number;
}


