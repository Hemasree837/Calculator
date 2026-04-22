function Calculator(){
    this.display=(val)=>{
        document.getElementById("result").value+=val;
    };
    this.calculate=(val)=>{
        let exp=document.getElementById("result").value;
        document.getElementById("result").value=eval(exp);
    };
    this.clearAll=()=>{
        document.getElementById("result").value="";
    };
    this.clearLast=()=>{
        let val=document.getElementById("result").value;
        document.getElementById("result").value=val.slice(0,-1);
    }
    this.plusOrMinus=()=>{
        let val=document.getElementById("result").value;
        if(val.startsWith('-')){
            document.getElementById("result").value=val.slice(1);
        }
        else{
            document.getElementById("result").value='-('+val+')';
        }
    }
}
var c1=new Calculator();
