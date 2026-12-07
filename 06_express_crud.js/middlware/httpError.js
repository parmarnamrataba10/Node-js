
class httpError extends error {

    constructor (statuscode,message){
        super(message);
        this.statuscode=statuscode;
        
    }
}
export default httpError;
