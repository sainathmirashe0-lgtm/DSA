class PatternProblem {
// Q116
firstQinp() {
    let result ="";
    let star ="*";
    for(let i = 0; i<6; i++) {
        for(let j= 0; j<i; j++) {
            result+=(` ${star}`)
        }
        result+= "\n"
    }
    return (` ${result}`);
    
}
secondQinp(){
    let result ="";
    for(let i =6; i>0; i--){
        for(let j=1; j<=i; j++){
            result+="*"
        }
        result+="\n";
    }
    return result;
}
thirdQinp(){
    let result ="";
    for(let i =0; i<=5; i++){
        for(let j =1; j<=i; j++){
            result+=j
        }
        result+="\n";
    }
    return result
}
fourthQinp(){
    let result ="";
    for(let i =6; i>=1; i--){
        for(let j =1; j<=i; j++){
            result+=j
        }
        result+="\n";
    }
    return result
}
fifthQinp() {
    let result = "";
    for(let i=0; i<6; i++) {
        let ch ='A';
        for(let j=0; j<=i; j++) {
            result+=ch;
             ch = String.fromCharCode(ch.charCodeAt(0) + 1);
        }
        result+="\n"
    }
    return result
}
sixthQinp(){
    let result ="";
    for(let i =0; i<6; i++){
        for(let j =1; j<=5; j++){
            result+="*"
        }
        result+="\n";
    }
    return result
}
seventhQinp(){
    let result ="";
    for(let i =1; i<6; i++){
        for(let j =1; j<=5; j++){
            result+=i
        }
        result+="\n";
    }
    return result
}
eightQinp(){
    let result ="";
    for(let i =0; i<6; i++){
        for(let j =1; j<=i; j++){
            result+=i
        }
        result+="\n";
    }
    return result
}

ninghtQinp(){
    let result = "";
    for(let i =4; i>=0; i--) {
        let ch ='A'
        for(let j = 0; j<=i; j++) {
           result+=ch;
            ch = String.fromCharCode(ch.charCodeAt(0) + 1); 
        }
        result+="\n"
    }
    return result
}
tenthQinp(){
    let result = "";
    let n=1;
    for(let i=1; i<=5; i++){
        for(let j=1; j<=i; j++) {
            result+=n;
            n++;
        }
        result+='\n';
    }
  return result  
}
Q11inp (){
let r = "";
for(let i =1; i<=5; i++) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+="*"
    }
    r+="\n"
}
return r
}
Q12inp (){
let r = "";
for(let i =5; i>=1; i--) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+="*"
    }
    r+="\n"
}
return r
}
Q13inp (){
let r = "";
for(let i =5; i>=1; i--) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i*2-1; k++) {
        r+="*"
    }
    r+="\n"
}
return r
}
Q14inp (){
let r = "";
for(let i =1; i<=5; i++) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i*2-1; k++) {
        r+="*"
    }
    r+="\n"
}
return r
}
Q15inp (){
let r = "";
for(let i =1; i<=5; i++) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+=k
    }
    r+="\n"
}
return r
}
Q16inp (){
let r = "";
for(let i =5; i>=1; i--) {
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+=k
    }
    r+="\n"
}
return r
}
Q17inp (){
let r = "";
for(let i =5; i>=1; i--) {
    let ch ='A';
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+=ch;
        ch = String.fromCharCode(ch.charCodeAt(0) + 1);
    }
    r+="\n"
}
return r
}
Q18inp (){
let r = "";
for(let i =1; i<=5; i++) {
    let ch ='A';
    for(let j=1; j<=5-i; j++) {
        r +=" ";
    }
    for(let k=1; k<=i; k++) {
        r+=ch;
        ch = String.fromCharCode(ch.charCodeAt(0) + 1);
    }
    r+="\n"
}
return r

}
Q19inp (){
let r = "";
let n=1;
for(let i =1; i<=5; i++) {
    for(let k=1; k<=i; k++) {
        r+=n;
        r+=" "
        n++;
        
    }
    r+="\n"
}
return r
}
Q20inp () {
let r = "";
for(let i =1; i<=5; i++) {
    for(let j=1; j<=5-i; j++) {
        r +="  ";
    }
    for(let k=1; k<=i; k++) {
        r+="* "
      
    } 
    
    r+="\n"
}
return r
}
}
let obj = new PatternProblem();
console.log(obj.Q20inp())

