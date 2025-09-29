import jwtDecode from 'jwt-decode';

class DecodeToken<T> {

    constructor(private typeJWT?: T) { }

    decode(token: string): T {
        return jwtDecode<T>(token);        
    }
}


export default DecodeToken;
